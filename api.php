<?php
header('Content-Type: application/json; charset=utf-8');
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$pdo = new PDO("mysql:host=localhost;dbname=kapesintahan_db;charset=utf8mb4", "root", "", [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
]);

if (!isset($_SESSION['auth_user'])) {
    $_SESSION['auth_user'] = [
        'userId' => 'USR-001',
        'userName' => 'Walk-in Guest',
        'username' => 'customer',
        'activeRole' => 'CUSTOMER',
        'loggedIn' => false
    ];
}

function logAudit(PDO $pdo, string $action, string $recId, string $actor, string $role, string $details): void {
    $stmt = $pdo->prepare("INSERT INTO audit_logs (action_type, record_id, actor_name, actor_role, details, log_time) VALUES (?, ?, ?, ?, ?, ?)");
    $stmt->execute([$action, $recId, $actor, $role, $details, date('h:i:s A')]);
}

$action = $_GET['action'] ?? '';
$input = json_decode(file_get_contents('php://input'), true);
if (!is_array($input)) $input = $_POST;
if ($action === '' && isset($input['action'])) $action = (string)$input['action'];

try {
    
    if ($action === 'get_profile') {
        $auth = $_SESSION['auth_user'] ?? null;
        if (!$auth || empty($auth['loggedIn'])) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Please sign in first.']);
            exit;
        }

        $stmt = $pdo->prepare(
            "SELECT user_code, full_name, username, email, phone, role, created_at
             FROM users WHERE user_code = ? LIMIT 1"
        );
        $stmt->execute([$auth['userId']]);
        $profile = $stmt->fetch();

        $ordStmt = $pdo->prepare(
            "SELECT * FROM orders WHERE owner_id = ? ORDER BY created_at DESC"
        );
        $ordStmt->execute([$auth['userId']]);
        $userOrders = $ordStmt->fetchAll();

        $itemStmt = $pdo->prepare(
            "SELECT item_code AS id, item_name AS name, price, quantity
             FROM order_items WHERE order_id = ?"
        );
        foreach ($userOrders as &$ord) {
            $itemStmt->execute([$ord['id']]);
            $ord['items'] = $itemStmt->fetchAll();
            $ord['customerName'] = $ord['customer_name'];
            $ord['orderMode'] = $ord['order_mode'];
            $ord['paymentMethod'] = $ord['payment_method'];
            $ord['total'] = (float)$ord['total_amount'];
            $ord['timestamp'] = $ord['created_at'];
        }

        echo json_encode([
            'success' => true,
            'profile' => $profile,
            'orders'  => $userOrders
        ]);
        exit;
    }

    if ($action === 'update_profile') {
        $auth = $_SESSION['auth_user'] ?? null;
        if (!$auth || empty($auth['loggedIn'])) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Please sign in first.']);
            exit;
        }

        $fullName = trim((string)($input['fullName'] ?? ''));
        $email    = strtolower(trim((string)($input['email'] ?? '')));
        $phone    = trim((string)($input['phone'] ?? ''));

        if ($fullName === '') {
            http_response_code(400);
            echo json_encode(['success' => false, 'message' => 'Full name cannot be empty.']);
            exit;
        }

        $stmt = $pdo->prepare(
            "UPDATE users
             SET full_name = ?, email = NULLIF(?, ''), phone = NULLIF(?, '')
             WHERE user_code = ?"
        );
        $stmt->execute([$fullName, $email, $phone, $auth['userId']]);

        $_SESSION['auth_user']['userName'] = $fullName;
        logAudit($pdo, 'PROFILE_UPDATE', $auth['userId'], $fullName, $auth['activeRole'], 'Updated customer profile details.');

        echo json_encode(['success' => true, 'session' => $_SESSION['auth_user']]);
        exit;
    }
    
    if ($action === 'signup') {
        $fullName = trim((string)($input['fullName'] ?? ''));
        $username = strtolower(trim((string)($input['username'] ?? '')));
        $email    = strtolower(trim((string)($input['email'] ?? '')));
        $phone    = trim((string)($input['phone'] ?? ''));
        $password = (string)($input['password'] ?? '');

        if ($fullName === '' || $username === '' || strlen($password) < 6) {
            http_response_code(400);
            echo json_encode([
                'success' => false,
                'message' => 'Full name, username, and a password (min 6 characters) are required.'
            ]);
            exit;
        }

        $check = $pdo->prepare("SELECT id FROM users WHERE username = ? LIMIT 1");
        $check->execute([$username]);
        if ($check->fetch()) {
            http_response_code(409);
            echo json_encode(['success' => false, 'message' => 'That username is already in use.']);
            exit;
        }

        $userCode = 'USR-' . rand(1000, 9999);
        $hash = password_hash($password, PASSWORD_DEFAULT);

        $stmt = $pdo->prepare(
            "INSERT INTO users (user_code, full_name, username, email, phone, password_plain, password_hash, role)
             VALUES (?, ?, ?, NULLIF(?, ''), NULLIF(?, ''), '', ?, 'CUSTOMER')"
        );
        $stmt->execute([$userCode, $fullName, $username, $email, $phone, $hash]);

        $_SESSION['auth_user'] = [
            'userId'     => $userCode,
            'userName'   => $fullName,
            'username'   => $username,
            'activeRole' => 'CUSTOMER',
            'loggedIn'   => true
        ];

        logAudit($pdo, 'SIGNUP', $userCode, $fullName, 'CUSTOMER', "New customer account registered ({$username}).");
        echo json_encode(['success' => true, 'session' => $_SESSION['auth_user']]);
        exit;
    }

    if ($action === 'login') {
        $u = strtolower(trim((string)($input['username'] ?? '')));
        $p = (string)($input['password'] ?? '');
        $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ? LIMIT 1");
        $stmt->execute([$u]);
        $user = $stmt->fetch();

        $validPass = false;
        if (!empty($user['password_hash'])) {
            $validPass = password_verify($p, $user['password_hash']);
        } elseif (isset($user['password_plain'])) {
            $validPass = hash_equals((string)$user['password_plain'], $p);
        }

        if (!$user || !$validPass) {
            http_response_code(401);
            echo json_encode(['success' => false, 'message' => 'Invalid username or password.']);
            exit;
        }

        $role = strtoupper($user['role']);
        $_SESSION['auth_user'] = [
            'userId'     => $user['user_code'],
            'userName'   => $user['full_name'],
            'username'   => $user['username'],
            'activeRole' => $role,
            'loggedIn'   => true
        ];
        logAudit($pdo, 'LOGIN', $user['user_code'], $user['full_name'], $role, "{$role} logged in.");
        echo json_encode(['success' => true, 'session' => $_SESSION['auth_user']]);
        exit;
    }

    if ($action === 'logout') {
        $actor = $_SESSION['auth_user']['userName'] ?? 'Store Admin';
        $role = $_SESSION['auth_user']['activeRole'] ?? 'ADMIN';
        logAudit($pdo, 'LOGOUT', 'ADM-001', $actor, $role, "{$role} logged out.");
        $_SESSION['auth_user'] = [
            'userId' => 'USR-001',
            'userName' => 'Walk-in Guest',
            'username' => 'customer',
            'activeRole' => 'CUSTOMER',
            'loggedIn' => false
        ];
        echo json_encode(['success' => true, 'session' => $_SESSION['auth_user']]);
        exit;
    }

    if ($action === 'create_order') {
        $name = trim((string)($input['customerName'] ?? 'Walk-in Guest'));
        $phone = trim((string)($input['customerPhone'] ?? '09000000000'));
        $mode = trim((string)($input['orderMode'] ?? 'Dine-in'));
        $addr = trim((string)($input['deliveryAddress'] ?? ''));
        $pay = trim((string)($input['paymentMethod'] ?? 'Cash'));
        $note = trim((string)($input['customerNote'] ?? ''));
        $acc = trim((string)($input['paymentAccount'] ?? ''));
        $ref = trim((string)($input['paymentReference'] ?? ''));
        $items = is_array($input['items'] ?? null) ? $input['items'] : [];
        $code = trim((string)($input['id'] ?? '')) ?: ('ORD-' . rand(1000, 9999));

        $total = 0;
        foreach ($items as $it) {
            $total += ((float)($it['price'] ?? 0)) * max(1, (int)($it['quantity'] ?? 1));
        }

        $pdo->beginTransaction();
        $stmt = $pdo->prepare("INSERT INTO orders (order_code, owner_id, customer_name, customer_phone, order_mode, delivery_address, payment_method, customer_note, payment_account, payment_reference, total_amount, status, time_placed) VALUES (?, 'USR-001', ?, ?, ?, ?, ?, ?, ?, ?, ?, 'PENDING', ?)");
        $stmt->execute([$code, $name, $phone, $mode, $addr, $pay, $note, $acc, $ref, $total, date('h:i:s A')]);
        $orderId = (int)$pdo->lastInsertId();

        $itemStmt = $pdo->prepare("INSERT INTO order_items (order_id, menu_item_id, item_name, unit_price, quantity) VALUES (?, ?, ?, ?, ?)");
        foreach ($items as $it) {
            $itemStmt->execute([$orderId, (string)($it['id'] ?? ''), (string)($it['name'] ?? 'Item'), (float)($it['price'] ?? 0), max(1, (int)($it['quantity'] ?? 1))]);
        }
        logAudit($pdo, 'CREATE', $code, $name, 'CUSTOMER', "Created order {$code} (₱" . number_format($total, 2) . ")");
        $pdo->commit();

        echo json_encode(['success' => true, 'id' => $code]);
        exit;
    }

    if ($action === 'get_orders') {
        $rows = $pdo->query("SELECT * FROM orders ORDER BY id DESC")->fetchAll();
        $itemRows = $pdo->query("SELECT * FROM order_items ORDER BY id ASC")->fetchAll();
        $byOrder = [];
        foreach ($itemRows as $ir) {
            $byOrder[(int)$ir['order_id']][] = [
                'id' => $ir['menu_item_id'],
                'name' => $ir['item_name'],
                'price' => (float)$ir['unit_price'],
                'quantity' => (int)$ir['quantity']
            ];
        }
        $orders = [];
        foreach ($rows as $r) {
            $orders[] = [
                'id' => $r['order_code'],
                'ownerId' => $r['owner_id'],
                'customerName' => $r['customer_name'],
                'customerPhone' => $r['customer_phone'],
                'orderMode' => $r['order_mode'],
                'deliveryAddress' => $r['delivery_address'] ?? '',
                'paymentMethod' => $r['payment_method'],
                'customerNote' => $r['customer_note'] ?? '',
                'items' => $byOrder[(int)$r['id']] ?? [],
                'total' => (float)$r['total_amount'],
                'status' => $r['status'],
                'timestamp' => $r['time_placed']
            ];
        }
        $audit = $pdo->query("SELECT log_time AS timestamp, actor_name AS actor, action_type AS action, record_id, details FROM audit_logs ORDER BY id DESC LIMIT 100")->fetchAll();
        echo json_encode(['success' => true, 'orders' => $orders, 'audit' => $audit]);
        exit;
    }

    if ($action === 'update_order') {
        $code = trim((string)($input['id'] ?? ''));
        $status = strtoupper(trim((string)($input['status'] ?? 'PENDING')));
        $name = trim((string)($input['customerName'] ?? ''));
        $mode = trim((string)($input['orderMode'] ?? 'Dine-in'));

        $stmt = $pdo->prepare("UPDATE orders SET customer_name = COALESCE(NULLIF(?, ''), customer_name), order_mode = COALESCE(NULLIF(?, ''), order_mode), status = ? WHERE order_code = ?");
        $stmt->execute([$name, $mode, $status, $code]);
        logAudit($pdo, 'UPDATE', $code, $_SESSION['auth_user']['userName'] ?? 'Store Admin', 'ADMIN', "Updated {$code} to status {$status}");
        echo json_encode(['success' => true]);
        exit;
    }

    if ($action === 'delete_order') {
        $code = trim((string)($input['id'] ?? ''));
        $stmt = $pdo->prepare("DELETE FROM orders WHERE order_code = ?");
        $stmt->execute([$code]);
        logAudit($pdo, 'DELETE', $code, $_SESSION['auth_user']['userName'] ?? 'Store Admin', 'ADMIN', "Deleted order {$code}");
        echo json_encode(['success' => true]);
        exit;
    }

    echo json_encode(['success' => false, 'message' => 'Unknown action']);
} catch (Throwable $e) {
    if ($pdo->inTransaction()) $pdo->rollBack();
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}