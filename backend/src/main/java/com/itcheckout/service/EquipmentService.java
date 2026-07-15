package com.itcheckout.service;

import com.itcheckout.dto.EquipmentRequest;
import com.itcheckout.dto.EquipmentResponse;
import com.itcheckout.exception.DuplicateResourceException;
import com.itcheckout.exception.ResourceNotFoundException;
import com.itcheckout.model.Assignment;
import com.itcheckout.model.Equipment;
import com.itcheckout.model.EquipmentStatus;
import com.itcheckout.repository.AssignmentRepository;
import com.itcheckout.repository.EquipmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class EquipmentService {

    private final EquipmentRepository equipmentRepository;
    private final AssignmentRepository assignmentRepository;

    public EquipmentService(EquipmentRepository equipmentRepository, AssignmentRepository assignmentRepository) {
        this.equipmentRepository = equipmentRepository;
        this.assignmentRepository = assignmentRepository;
    }

    @Transactional
    public EquipmentResponse addEquipment(EquipmentRequest request) {
        if (equipmentRepository.existsByAssetTagIgnoreCase(request.getAssetTag())) {
            throw new DuplicateResourceException(
                    "Equipment with asset tag '" + request.getAssetTag() + "' already exists");
        }

        Equipment equipment = new Equipment();
        equipment.setAssetTag(request.getAssetTag());
        equipment.setName(request.getName());
        equipment.setType(request.getType());
        equipment.setSerialNumber(request.getSerialNumber());
        equipment.setModel(request.getModel());
        equipment.setStatus(EquipmentStatus.AVAILABLE);

        Equipment saved = equipmentRepository.save(equipment);
        return toResponse(saved);
    }

    public List<EquipmentResponse> getAll() {
        return equipmentRepository.findAll().stream()
                .map(this::toResponse)
                .toList();
    }

    public List<EquipmentResponse> search(String term) {
        if (term == null || term.isBlank()) {
            return getAll();
        }
        return equipmentRepository.search(term).stream()
                .map(this::toResponse)
                .toList();
    }

    public EquipmentResponse getById(Long id) {
        Equipment equipment = equipmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found with id: " + id));
        return toResponse(equipment);
    }

    private EquipmentResponse toResponse(Equipment equipment) {
        String holderName = null;
        String holderCode = null;

        if (equipment.getStatus() == EquipmentStatus.ISSUED) {
            Optional<Assignment> active = assignmentRepository.findFirstByEquipmentIdAndReturnedAtIsNull(equipment.getId());
            if (active.isPresent()) {
                holderName = active.get().getEmployee().getFullName();
                holderCode = active.get().getEmployee().getEmployeeCode();
            }
        }

        return new EquipmentResponse(equipment, holderName, holderCode);
    }
}
