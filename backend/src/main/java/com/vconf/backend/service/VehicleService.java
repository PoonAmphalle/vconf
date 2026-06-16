package com.vconf.backend.service;

package com.vconf.backend.service;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class VehicleService {

    public List<String> getSegments() {
        return List.of(
                "Small Car",
                "Compact Car",
                "Sedan",
                "SUV",
                "Luxury Car"
        );
    }

    public List<String> getManufacturers(String segment) {

        switch (segment) {
            case "Small Car":
                return List.of("Maruti", "Hyundai");

            case "Compact Car":
                return List.of("Tata", "Hyundai");

            case "Sedan":
                return List.of("Honda", "Hyundai");

            case "SUV":
                return List.of("Hyundai", "Tata");

            case "Luxury Car":
                return List.of("BMW", "Audi");

            default:
                return List.of();
        }
    }

    public List<String> getModels(String manufacturer) {

        switch (manufacturer) {
            case "Maruti":
                return List.of("Alto", "WagonR");

            case "Honda":
                return List.of("City", "Amaze");

            case "Hyundai":
                return List.of("i10", "i20", "Creta", "Verna");

            case "Tata":
                return List.of("Tiago", "Harrier");

            case "BMW":
                return List.of("X5");

            case "Audi":
                return List.of("Q7");

            default:
                return List.of();
        }
    }
}