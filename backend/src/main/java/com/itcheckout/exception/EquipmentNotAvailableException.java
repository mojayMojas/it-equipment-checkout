package com.itcheckout.exception;

/**
 * Thrown when an attempt is made to assign equipment that is
 * already issued (or otherwise not available). This is the
 * guard that prevents double assignment.
 */
public class EquipmentNotAvailableException extends RuntimeException {
    public EquipmentNotAvailableException(String message) {
        super(message);
    }
}
