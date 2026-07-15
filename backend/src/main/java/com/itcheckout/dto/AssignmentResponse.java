package com.itcheckout.dto;

import com.itcheckout.model.Assignment;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class AssignmentResponse {
    private final Long id;
    private final Long equipmentId;
    private final String equipmentAssetTag;
    private final String equipmentName;
    private final Long employeeId;
    private final String employeeName;
    private final String employeeCode;
    private final LocalDateTime issuedAt;
    private final LocalDateTime returnedAt;
    private final String issueNotes;
    private final String returnNotes;
    private final boolean active;

    public AssignmentResponse(Assignment a) {
        this.id = a.getId();
        this.equipmentId = a.getEquipment().getId();
        this.equipmentAssetTag = a.getEquipment().getAssetTag();
        this.equipmentName = a.getEquipment().getName();
        this.employeeId = a.getEmployee().getId();
        this.employeeName = a.getEmployee().getFullName();
        this.employeeCode = a.getEmployee().getEmployeeCode();
        this.issuedAt = a.getIssuedAt();
        this.returnedAt = a.getReturnedAt();
        this.issueNotes = a.getIssueNotes();
        this.returnNotes = a.getReturnNotes();
        this.active = a.isActive();
    }
}
