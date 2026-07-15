package com.itcheckout.repository;

import com.itcheckout.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    boolean existsByEmployeeCodeIgnoreCase(String employeeCode);
    Optional<Employee> findByEmployeeCodeIgnoreCase(String employeeCode);
}
