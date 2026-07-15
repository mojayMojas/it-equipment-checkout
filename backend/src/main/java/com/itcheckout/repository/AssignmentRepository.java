package com.itcheckout.repository;

import com.itcheckout.model.Assignment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AssignmentRepository extends JpaRepository<Assignment, Long> {

    List<Assignment> findAllByOrderByIssuedAtDesc();

    Optional<Assignment> findFirstByEquipmentIdAndReturnedAtIsNull(Long equipmentId);

    List<Assignment> findByEquipmentIdOrderByIssuedAtDesc(Long equipmentId);

    List<Assignment> findByEmployeeIdOrderByIssuedAtDesc(Long employeeId);
}
