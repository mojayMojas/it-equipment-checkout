package com.itcheckout.service;

import com.itcheckout.dto.AssignRequest;
import com.itcheckout.dto.AssignmentResponse;
import com.itcheckout.dto.ReturnRequest;
import com.itcheckout.exception.EquipmentNotAvailableException;
import com.itcheckout.exception.ResourceNotFoundException;
import com.itcheckout.model.Assignment;
import com.itcheckout.model.Employee;
import com.itcheckout.model.Equipment;
import com.itcheckout.model.EquipmentStatus;
import com.itcheckout.repository.AssignmentRepository;
import com.itcheckout.repository.EmployeeRepository;
import com.itcheckout.repository.EquipmentRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class AssignmentService {

    private final EquipmentRepository equipmentRepository;
    private final EmployeeRepository employeeRepository;
    private final AssignmentRepository assignmentRepository;

    public AssignmentService(EquipmentRepository equipmentRepository,
                              EmployeeRepository employeeRepository,
                              AssignmentRepository assignmentRepository) {
        this.equipmentRepository = equipmentRepository;
        this.employeeRepository = employeeRepository;
        this.assignmentRepository = assignmentRepository;
    }

    /**
     * Assigns a piece of equipment to an employee.
     *
     * The equipment row is locked for the duration of the transaction
     * (see EquipmentRepository#findByIdForUpdate) and its status is
     * re-checked right before the assignment is created. This is what
     * actually prevents double assignment: even if two requests for the
     * same equipment arrive at nearly the same instant, the second one
     * will block on the lock, then fail the status check once the first
     * transaction commits.
     */
    @Transactional
    public AssignmentResponse assign(AssignRequest request) {
        Equipment equipment = equipmentRepository.findByIdForUpdate(request.getEquipmentId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Equipment not found with id: " + request.getEquipmentId()));

        if (equipment.getStatus() == EquipmentStatus.ISSUED) {
            throw new EquipmentNotAvailableException(
                    "Equipment '" + equipment.getAssetTag() + "' is already issued. "
                            + "It must be returned before it can be reassigned.");
        }

        if (equipment.getStatus() == EquipmentStatus.RETIRED) {
            throw new EquipmentNotAvailableException(
                    "Equipment '" + equipment.getAssetTag() + "' is retired and cannot be assigned.");
        }

        Employee employee = employeeRepository.findById(request.getEmployeeId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Employee not found with id: " + request.getEmployeeId()));

        Assignment assignment = new Assignment();
        assignment.setEquipment(equipment);
        assignment.setEmployee(employee);
        assignment.setIssuedAt(LocalDateTime.now());
        assignment.setIssueNotes(request.getNotes());
        assignmentRepository.save(assignment);

        equipment.setStatus(EquipmentStatus.ISSUED);
        equipmentRepository.save(equipment);

        return new AssignmentResponse(assignment);
    }

    @Transactional
    public AssignmentResponse returnEquipment(Long assignmentId, ReturnRequest request) {
        Assignment assignment = assignmentRepository.findById(assignmentId)
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Assignment not found with id: " + assignmentId));

        if (!assignment.isActive()) {
            throw new EquipmentNotAvailableException(
                    "This assignment has already been returned.");
        }

        assignment.setReturnedAt(LocalDateTime.now());
        assignment.setReturnNotes(request != null ? request.getNotes() : null);
        assignmentRepository.save(assignment);

        Equipment equipment = equipmentRepository.findByIdForUpdate(assignment.getEquipment().getId())
                .orElseThrow(() -> new ResourceNotFoundException("Equipment not found"));
        equipment.setStatus(EquipmentStatus.AVAILABLE);
        equipmentRepository.save(equipment);

        return new AssignmentResponse(assignment);
    }

    public List<AssignmentResponse> getHistory() {
        return assignmentRepository.findAllByOrderByIssuedAtDesc().stream()
                .map(AssignmentResponse::new)
                .toList();
    }

    public List<AssignmentResponse> getHistoryForEquipment(Long equipmentId) {
        return assignmentRepository.findByEquipmentIdOrderByIssuedAtDesc(equipmentId).stream()
                .map(AssignmentResponse::new)
                .toList();
    }

    public List<AssignmentResponse> getHistoryForEmployee(Long employeeId) {
        return assignmentRepository.findByEmployeeIdOrderByIssuedAtDesc(employeeId).stream()
                .map(AssignmentResponse::new)
                .toList();
    }
}
