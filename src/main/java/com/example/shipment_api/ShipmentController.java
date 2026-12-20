
package com.example.shipment_api;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/shipments")
@CrossOrigin(origins = "http://localhost:3000")
public class ShipmentController {

    private final ShipmentRepository repository;

    public ShipmentController(ShipmentRepository repository) {
        this.repository = repository;
    }

    // Get all shipments
    @GetMapping
    public List<Shipment> getAllShipments() {
        return repository.findAll();
    }

    // Get shipment by ID
    @GetMapping("/{id}")
    public ResponseEntity<Shipment> getShipmentById(
            @PathVariable String id) {

        return repository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Add shipment
    @PostMapping
    public ResponseEntity<Shipment> addShipment(
            @RequestBody Shipment shipment) {

        shipment.setId(null);

        Shipment savedShipment = repository.save(shipment);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedShipment);
    }

    // Update shipment
    @PutMapping("/{id}")
    public ResponseEntity<Shipment> updateShipment(
            @PathVariable String id,
            @RequestBody Shipment updatedShipment) {

        return repository.findById(id)
                .map(existingShipment -> {

                    existingShipment.setSenderName(
                            updatedShipment.getSenderName());

                    existingShipment.setReceiverName(
                            updatedShipment.getReceiverName());

                    existingShipment.setDestination(
                            updatedShipment.getDestination());

                    existingShipment.setStatus(
                            updatedShipment.getStatus());

                    Shipment savedShipment =
                            repository.save(existingShipment);

                    return ResponseEntity.ok(savedShipment);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    // Delete shipment
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShipment(
            @PathVariable String id) {

        if (!repository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }

        repository.deleteById(id);

        return ResponseEntity.noContent().build();
    }
}
