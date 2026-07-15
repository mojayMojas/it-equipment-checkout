package com.itcheckout.service;

import com.itcheckout.dto.EmployeeRequest;
import com.itcheckout.exception.DuplicateResourceException;
import com.itcheckout.exception.ResourceNotFoundException;
import com.itcheckout.model.Employee;
import com.itcheckout.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Transactional
    public Employee addEmployee(EmployeeRequest request) {
        if (employeeRepository.existsByEmployeeCodeIgnoreCase(request.getEmployeeCode())) {
            throw new DuplicateResourceException(
                    "Employee with code '" + request.getEmployeeCode() + "' already exists");
        }
        Employee employee = new Employee();
        employee.setEmployeeCode(request.getEmployeeCode());
        employee.setFullName(request.getFullName());
        employee.setDepartment(request.getDepartment());
        employee.setEmail(request.getEmail());
        return employeeRepository.save(employee);
    }

    public List<Employee> getAll() {
        return employeeRepository.findAll();
    }

    public Employee getById(Long id) {
        return employeeRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Employee not found with id: " + id));
    }
}
