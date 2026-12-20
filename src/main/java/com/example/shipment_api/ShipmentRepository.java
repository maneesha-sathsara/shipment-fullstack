package com.example.shipment_api;

import org.springframework.data.mongodb.repository.MongoRepository;

public interface ShipmentRepository
        extends MongoRepository<Shipment, String> {
}
