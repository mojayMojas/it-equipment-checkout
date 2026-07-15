package com.itcheckout.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class AssignRequest {

    @NotNull(message = "Equipment id is required")
    private Long equipmentId;

    @NotNull(message = "Employee id is required")
    private Long employeeId;

    private String notes;
}
