class InMemoryContactRepository {
  constructor() {
    this.contacts = new Map();
    this.nextId = 1;
  }

  async list(userId) {
    return [...this.contacts.values()].filter((contact) => contact.userId === userId);
  }

  async create(userId, contact) {
    const created = {
      id: String(this.nextId++),
      userId,
      ...contact,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    this.contacts.set(created.id, created);
    return created;
  }

  async findById(userId, id) {
    const contact = this.contacts.get(id);
    return contact && contact.userId === userId ? contact : null;
  }

  async update(userId, id, contact) {
    const existing = await this.findById(userId, id);
    if (!existing) {
      return null;
    }

    const updated = {
      ...existing,
      ...contact,
      updatedAt: new Date().toISOString(),
    };
    this.contacts.set(id, updated);
    return updated;
  }

  async remove(userId, id) {
    const existing = await this.findById(userId, id);
    if (!existing) {
      return false;
    }
    this.contacts.delete(id);
    return true;
  }
}

class PgContactRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async list(userId) {
    const result = await this.pool.query(
      `SELECT id, user_id AS "userId", name, relationship, phone, phone_label AS "phoneLabel",
              source_contact_id AS "sourceContactId", created_at AS "createdAt",
              updated_at AS "updatedAt"
         FROM safety_emergency_contacts
        WHERE user_id = $1
        ORDER BY created_at DESC`,
      [userId],
    );
    return result.rows;
  }

  async create(userId, contact) {
    const result = await this.pool.query(
      `INSERT INTO safety_emergency_contacts
         (user_id, name, relationship, phone, phone_label, source_contact_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, user_id AS "userId", name, relationship, phone,
                 phone_label AS "phoneLabel", source_contact_id AS "sourceContactId",
                 created_at AS "createdAt", updated_at AS "updatedAt"`,
      [
        userId,
        contact.name,
        contact.relationship,
        contact.phone,
        contact.phoneLabel,
        contact.sourceContactId,
      ],
    );
    return result.rows[0];
  }

  async findById(userId, id) {
    const result = await this.pool.query(
      `SELECT id, user_id AS "userId", name, relationship, phone,
              phone_label AS "phoneLabel", source_contact_id AS "sourceContactId",
              created_at AS "createdAt", updated_at AS "updatedAt"
         FROM safety_emergency_contacts
        WHERE id = $1 AND user_id = $2`,
      [id, userId],
    );
    return result.rows[0] || null;
  }

  async update(userId, id, contact) {
    const result = await this.pool.query(
      `UPDATE safety_emergency_contacts
          SET name = $3, relationship = $4, phone = $5,
              phone_label = $6, source_contact_id = $7, updated_at = NOW()
        WHERE id = $1 AND user_id = $2
        RETURNING id, user_id AS "userId", name, relationship, phone,
                  phone_label AS "phoneLabel", source_contact_id AS "sourceContactId",
                  created_at AS "createdAt", updated_at AS "updatedAt"`,
      [
        id,
        userId,
        contact.name,
        contact.relationship,
        contact.phone,
        contact.phoneLabel,
        contact.sourceContactId,
      ],
    );
    return result.rows[0] || null;
  }

  async remove(userId, id) {
    const result = await this.pool.query(
      `DELETE FROM safety_emergency_contacts WHERE id = $1 AND user_id = $2`,
      [id, userId],
    );
    return result.rowCount > 0;
  }
}

module.exports = { InMemoryContactRepository, PgContactRepository };
