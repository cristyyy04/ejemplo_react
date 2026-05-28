<?php
// Permitir cualquier origen (solo para desarrollo)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include ('config.php'); // Incluimos la conexión a la base de datos

$method = $_SERVER['REQUEST_METHOD'];
$con=getDBCon();
// Ejemplo de Endpoint: Obtener datos (GET)
if ($method === 'GET') {
    try {
        $sql = "SELECT * FROM alumnos";
$result = mysqli_query($con, $sql);
$resultados = $result->fetch_all(MYSQLI_ASSOC);
        
        echo json_encode($resultados);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["error" => "Error al obtener datos: " . $e->getMessage()]);
    }
}

// Ejemplo de Endpoint: Insertar datos (POST)
if ($method === 'POST') {
    // Leemos el JSON que envía Preact
    $data = json_decode(file_get_contents("php://input"), true);
    
    if (!empty($data['nombre'])) {
         
            $sql = "INSERT INTO alumnos (nombre, apellido,modalidad)
                    VALUES (?,?,?)";
   $rta=mysqli_prepare($con,$sql);
    mysqli_stmt_bind_param(
    $rta,
    "sss",
    $data['nombre'],
    $data['apellido'],
    $data['modalidad']
);

mysqli_stmt_execute($rta);      
        http_response_code(201);
        echo json_encode(["mensaje" => "Item creado con éxito"]);
    } else {
        http_response_code(400);
        echo json_encode(["error" => "Datos incompletos"]);
    }
}