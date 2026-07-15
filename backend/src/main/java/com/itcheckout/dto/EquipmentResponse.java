package com.itcheckout.dto;

import com.itcheckout.model.Equipment;
import com.itcheckout.model.EquipmentStatus;
import com.itcheckout.model.EquipmentType;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class EquipmentResponse {
    private final Long id;
    private final String assetTag;
    private final String name;
    private final EquipmentType type;
    private final String serialNumber;
    private final String model;
    private final EquipmentStatus status;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;

    // Populated only when equipment is currently issued
    private final String currentHolderName;
    private final String currentHolderCode;

    public EquipmentResponse(Equipment e, String currentHolderName, String currentHolderCode) {
        this.id = e.getId();
        this.assetTag = e.getAssetTag();
        this.name = e.getName();
        this.type = e.getType();
        this.serialNumber = e.getSerialNumber();
        this.model = e.getModel();
        this.status = e.getStatus();
        this.createdAt = e.getCreatedAt();
        this.updatedAt = e.getUpdatedAt();
        this.currentHolderName = currentHolderName;
        this.currentHolderCode = currentHolderCode;
    }
}
