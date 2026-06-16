package com.vconf.backend.controller;

import com.vconf.backend.service.VehicleService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/vehicle")
@CrossOrigin(origins = "http://localhost:5173")
public class VehicleController {

    private final VehicleService vehicleService;

    public VehicleController(VehicleService vehicleService) {
        this.vehicleService = vehicleService;
    }

    @GetMapping("/segments")
    public List<String> getSegments() {
        return vehicleService.getSegments();
    }

    @GetMapping("/manufacturers/{segment}")
    public List<String> getManufacturers(@PathVariable String segment) {
        return vehicleService.getManufacturers(segment);
    }

    @GetMapping("/models/{manufacturer}")
    public List<String> getModels(@PathVariable String manufacturer) {
        return vehicleService.getModels(manufacturer);
    }
}