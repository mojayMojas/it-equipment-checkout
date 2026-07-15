package com.itcheckout.controller;

import com.itcheckout.dto.AssignRequest;
import com.itcheckout.dto.AssignmentResponse;
import com.itcheckout.dto.ReturnRequest;
import com.itcheckout.service.AssignmentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
public class AssignmentController {

    private final AssignmentService assignmentService;

    public AssignmentController(AssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }

    @PostMapping
    public ResponseEntity<AssignmentResponse> assign(@Valid @RequestBody AssignRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(assignmentService.assign(request));
    }

    @PostMapping("/{id}/return")
    public ResponseEntity<AssignmentResponse> returnEquipment(@PathVariable Long id,
                                                               @RequestBody(required = false) ReturnRequest request) {
        return ResponseEntity.ok(assignmentService.returnEquipment(id, request));
    }

    @GetMapping
    public ResponseEntity<List<AssignmentResponse>> history(
            @RequestParam(required = false) Long equipmentId,
            @RequestParam(required = false) Long employeeId) {
        if (equipmentId != null) {
            return ResponseEntity.ok(assignmentService.getHistoryForEquipment(equipmentId));
        }
        if (employeeId != null) {
            return ResponseEntity.ok(assignmentService.getHistoryForEmployee(employeeId));
        }
        return ResponseEntity.ok(assignmentService.getHistory());
    }
}
