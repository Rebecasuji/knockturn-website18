import { query } from "./db";

export interface Service {
  id: number;
  title: string;
  description?: string;
  property_type: string;
  property_subtype?: string;
  city: string;
  location: string;
  category: string;
  readiness_status?: string;
  transaction_type?: string;
  sale_type?: string;
  area?: number;
  price?: number;
  rent?: number;
  expiry_date?: string;
  images?: string[];
  key_features?: string[];
  contact?: { name?: string; phone?: string; email?: string };
  listed_by: string;
  published?: boolean;
}

// GET ALL
export const getServices = async (): Promise<Service[]> => {
  const result = await query(`SELECT * FROM services ORDER BY id DESC`);
  return result.rows;
};

// GET BY ID
export const getServiceById = async (id: number): Promise<Service | null> => {
  const result = await query(`SELECT * FROM services WHERE id=$1`, [id]);
  return result.rows[0] ?? null;
};

// ADD
export const addService = async (service: Partial<Service>): Promise<Service> => {
  const result = await query(
    `INSERT INTO services
      (title, description, property_type, property_subtype, city, location, category,
       readiness_status, transaction_type, sale_type, area, price, rent, expiry_date,
       images, key_features, contact, listed_by, published)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19)
     RETURNING *`,
    [
      service.title,
      service.description ?? null,
      service.property_type,
      service.property_subtype ?? null,
      service.city,
      service.location,
      service.category,
      service.readiness_status ?? null,
      service.transaction_type ?? null,
      service.sale_type ?? null,
      service.area ?? null,
      service.price ?? null,
      service.rent ?? null,
      service.expiry_date ?? null,
      service.images ?? [],
      service.key_features ?? [],
      service.contact ?? {},
      service.listed_by,
      service.published ?? true,
    ]
  );
  return result.rows[0];
};

// UPDATE
export const updateService = async (id: number, service: Partial<Service>): Promise<Service | null> => {
  // Build dynamic SET clause
  const fields = Object.keys(service);
  if (!fields.length) return null;

  const values = Object.values(service);
  const set = fields.map((f, i) => `"${f}"=$${i + 1}`).join(", ");

  const result = await query(
    `UPDATE services SET ${set}, updated_at=NOW() WHERE id=$${fields.length + 1} RETURNING *`,
    [...values, id]
  );

  return result.rows[0] ?? null;
};

// DELETE
export const deleteService = async (id: number): Promise<boolean> => {
  const result = await query(`DELETE FROM services WHERE id=$1`, [id]);
  return (result.rowCount ?? 0) > 0;
};
