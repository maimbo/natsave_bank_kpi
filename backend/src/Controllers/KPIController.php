<?php

class KPIController {
    
    public function getROA() {
        $jsonFile = __DIR__ . '/../../../data/roa_summary.json';
        
        if (!file_exists($jsonFile)) {
            http_response_code(500);
            return json_encode(["error" => "Data file not found"]);
        }

        $data = file_get_contents($jsonFile);
        return $data;
    }
}
