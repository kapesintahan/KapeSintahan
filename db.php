<?php
header('Content-Type: application/json; charset=utf-8');

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

$host = 'localhost';
$dbname = 'kapesintahan_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO(
        "mysql:host={$host};dbname={$dbname};charset=utf8mb4",
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Database connection failed: ' . $e->getMessage()
    ]);
    exit;
}

if (!isset($_SESSION['auth_user'])) {
    $_SESSION['auth_user'] = [
        'userId' => 'USR-001',
        'userName' => 'Walk-in Guest',
        'username' => 'customer',
        'activeRole' => 'CUSTOMER',
        'loggedIn' => false
    ];
}

function writeAuditLog(PDO $pdo, string $actionType, string $recordId, string $actorName, string $actorRole, string $details): void {
    $stmt = $pdo->prepare(
        "INSERT INTO audit_logs (action_type, record_id, actor_name, actor_role, details, log_time)
         VALUES (:action_type, :record_id, :actor_name, :actor_role, :details, :log_time)"
    );
    $stmt->execute([
        ':action_type' => $actionType,
        ':record_id' => $recordId,
        ':actor_name' => $actorName,
        ':actor_role' => $actorRole,
        ':details' => $details,
        ':log_time' => date('h:i:s A')
    ]);
}

function requireAdmin(): void {
    $role = $_SESSION['auth_user']['activeRole'] ?? 'CUSTOMER';
    $loggedIn = !empty($_SESSION['auth_user']['loggedIn']);
    if ($role !== 'ADMIN' || !$loggedIn) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'message' => 'Admin login required for this action.'
        ]);
        exit;
    }
}