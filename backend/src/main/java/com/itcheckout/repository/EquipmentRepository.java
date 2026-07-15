package com.itcheckout.repository;

import com.itcheckout.model.Equipment;
import com.itcheckout.model.EquipmentStatus;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface EquipmentRepository extends JpaRepository<Equipment, Long> {

    boolean existsByAssetTagIgnoreCase(String assetTag);

    Optional<Equipment> findByAssetTagIgnoreCase(String assetTag);

    List<Equipment> findByStatus(EquipmentStatus status);

    @Query("""
        SELECT e FROM Equipment e
        WHERE LOWER(e.assetTag) LIKE LOWER(CONCAT('%', :term, '%'))
           OR LOWER(e.name) LIKE LOWER(CONCAT('%', :term, '%'))
           OR LOWER(e.serialNumber) LIKE LOWER(CONCAT('%', :term, '%'))
           OR LOWER(e.model) LIKE LOWER(CONCAT('%', :term, '%'))
        """)
    List<Equipment> search(@Param("term") String term);

    // Row-level lock so two concurrent "assign" requests for the
    // same piece of equipment cannot both pass the availability check.
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT e FROM Equipment e WHERE e.id = :id")
    Optional<Equipment> findByIdForUpdate(@Param("id") Long id);
}
