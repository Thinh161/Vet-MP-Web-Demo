import { AxiosError, AxiosHeaders, AxiosResponse, InternalAxiosRequestConfig } from "axios";
import type { Appointment } from "../types/appointment.type";
import type { CatalogService } from "../types/catalog.type";
import type { Pet } from "../types/pet.type";

const MOCK_STORAGE_KEY = "vetmp_mock_db_v1";
const MOCK_DELAY_MS = 180;

export const DEMO_CREDENTIALS = {
  email: "demo@vetcare.vn",
  password: "password123",
};

export const isMockApiEnabled =
  String(process.env.EXPO_PUBLIC_USE_MOCK_API ?? "").toLowerCase() === "true";

interface MockUser {
  user_id: number;
  full_name: string;
  email: string;
  phone_number: string;
  password: string;
  role: string;
  status: string;
  avatar: string | null;
  address: string | null;
}

interface MockMedicalRecord {
  record_id: number;
  appointment_id: number;
  symptoms: string | null;
  diagnosis: string | null;
  notes: string | null;
  status: string;
}

interface MockPrescription {
  prescription_id: number;
  record_id: number;
  medicine_id: number;
  quantity: number;
  dosage: string | null;
  usage_instructions: string | null;
  notes: string | null;
}

interface MockMedicine {
  medicine_id: number;
  name: string;
}

interface MockDatabase {
  users: MockUser[];
  pets: Pet[];
  services: CatalogService[];
  appointments: Appointment[];
  medicalRecords: MockMedicalRecord[];
  prescriptions: MockPrescription[];
  medicines: MockMedicine[];
  nextIds: {
    user: number;
    pet: number;
    appointment: number;
  };
}

function formatIsoDateOffset(daysOffset: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysOffset);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createInitialDb(): MockDatabase {
  const now = new Date().toISOString();

  return {
    users: [
      {
        user_id: 1,
        full_name: "Alex Nguyen",
        email: DEMO_CREDENTIALS.email,
        phone_number: "0901234567",
        password: DEMO_CREDENTIALS.password,
        role: "customer",
        status: "active",
        avatar:
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80",
        address: "District 1, Ho Chi Minh City",
      },
    ],
    pets: [
      {
        pet_id: 1,
        owner_id: 1,
        name: "Milo",
        sex: "male",
        species: "Dog",
        breed: "Pembroke Welsh Corgi",
        birth_date: "2024-03-15",
        weight: 8.5,
        notes: "Mild chicken allergy. Friendly with other pets and enjoys morning walks.",
        avatar:
          "https://images.unsplash.com/photo-1612536057832-2ff7ead58194?auto=format&fit=crop&w=400&q=80",
        is_deleted: false,
        created_at: now,
        updated_at: now,
      },
      {
        pet_id: 2,
        owner_id: 1,
        name: "Momo",
        sex: "female",
        species: "Cat",
        breed: "British Shorthair",
        birth_date: "2023-08-10",
        weight: 4.2,
        notes: "Annual rabies and FVRCP vaccinations up to date.",
        avatar:
          "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80",
        is_deleted: false,
        created_at: now,
        updated_at: now,
      },
      {
        pet_id: 3,
        owner_id: 1,
        name: "Boba",
        sex: "male",
        species: "Dog",
        breed: "Golden Retriever",
        birth_date: "2022-11-20",
        weight: 24.0,
        notes: "Routine joint supplement monitoring every 6 months.",
        avatar:
          "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=400&q=80",
        is_deleted: false,
        created_at: now,
        updated_at: now,
      },
    ],
    services: [
      {
        service_id: 1,
        name: "General Health Checkup",
        description:
          "Comprehensive physical examination, temperature, heart/lung auscultation, and nutrition advice.",
        price: 35,
        is_active: true,
      },
      {
        service_id: 2,
        name: "Core Vaccination Package",
        description:
          "Preventive core vaccines for dogs and cats with pre-vaccination wellness screening.",
        price: 45,
        is_active: true,
      },
      {
        service_id: 3,
        name: "Dental Scaling & Polish",
        description:
          "Ultrasonic tartar removal, gum health evaluation, and enamel polishing.",
        price: 60,
        is_active: true,
      },
      {
        service_id: 4,
        name: "Full Grooming & Spa",
        description:
          "Medicated bath, coat trimming, ear cleaning, and nail care in a calm environment.",
        price: 30,
        is_active: true,
      },
      {
        service_id: 5,
        name: "Ultrasound & X-Ray Scan",
        description:
          "Diagnostic imaging for abdominal, thoracic, and orthopedic assessments.",
        price: 85,
        is_active: true,
      },
      {
        service_id: 6,
        name: "Surgery Consultation",
        description:
          "Pre-operative evaluation, bloodwork review, and recovery planning with senior vets.",
        price: 50,
        is_active: true,
      },
    ],
    appointments: [
      {
        appointment_id: 101,
        pet_id: 1,
        service_id: 1,
        staff_id: 2,
        appointment_date: formatIsoDateOffset(1),
        start_time: "09:30:00",
        end_time: "10:30:00",
        status: "confirmed",
        note: "Annual wellness checkup and weight tracking.",
        service_price: 35,
        created_at: now,
        updated_at: now,
      },
      {
        appointment_id: 102,
        pet_id: 2,
        service_id: 2,
        staff_id: 3,
        appointment_date: formatIsoDateOffset(3),
        start_time: "14:00:00",
        end_time: "15:00:00",
        status: "pending",
        note: "Booster vaccination follow-up.",
        service_price: 45,
        created_at: now,
        updated_at: now,
      },
      {
        appointment_id: 103,
        pet_id: 3,
        service_id: 3,
        staff_id: 2,
        appointment_date: formatIsoDateOffset(-5),
        start_time: "10:00:00",
        end_time: "11:00:00",
        status: "completed",
        note: "Mild tartar buildup on upper molars, scaling completed smoothly.",
        service_price: 60,
        created_at: now,
        updated_at: now,
      },
      {
        appointment_id: 104,
        pet_id: 1,
        service_id: 4,
        staff_id: 4,
        appointment_date: formatIsoDateOffset(-12),
        start_time: "15:30:00",
        end_time: "16:30:00",
        status: "cancelled",
        cancellation_reason: "Rescheduled to weekend slot",
        note: "Full bath & nail trim.",
        service_price: 30,
        created_at: now,
        updated_at: now,
      },
    ],
    medicalRecords: [
      {
        record_id: 1,
        appointment_id: 103,
        symptoms: "Mild tartar accumulation and slight gingivitis",
        diagnosis: "Grade 1 periodontal tartar, resolved after ultrasonic scaling",
        notes: "Brush teeth 3 times per week and avoid very hard bones.",
        status: "completed",
      },
    ],
    prescriptions: [
      {
        prescription_id: 1,
        record_id: 1,
        medicine_id: 3,
        quantity: 1,
        dosage: "Thin layer once daily",
        usage_instructions: "Apply gently along the gumline after evening meal for 7 days.",
        notes: "Avoid food/water for 20 minutes after application.",
      },
      {
        prescription_id: 2,
        record_id: 1,
        medicine_id: 4,
        quantity: 2,
        dosage: "5g per day",
        usage_instructions: "Mix with morning food for digestive support.",
        notes: "Store in a cool dry place.",
      },
    ],
    medicines: [
      { medicine_id: 1, name: "Amoxicillin Vet 250mg" },
      { medicine_id: 2, name: "Meloxicam Oral Suspension" },
      { medicine_id: 3, name: "Chlorhexidine Dental Gel" },
      { medicine_id: 4, name: "Probiotic Digestive Paste" },
    ],
    nextIds: {
      user: 2,
      pet: 4,
      appointment: 105,
    },
  };
}

let memoryDb: MockDatabase | null = null;

function readDb(): MockDatabase {
  if (typeof globalThis !== "undefined" && "localStorage" in globalThis) {
    try {
      const raw = globalThis.localStorage.getItem(MOCK_STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw) as MockDatabase;
      }
      const seeded = createInitialDb();
      globalThis.localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(seeded));
      return seeded;
    } catch {
      // Fallback to in-memory database if localStorage is unavailable or blocked.
    }
  }

  if (!memoryDb) {
    memoryDb = createInitialDb();
  }
  return memoryDb;
}

function writeDb(db: MockDatabase): void {
  memoryDb = db;
  if (typeof globalThis !== "undefined" && "localStorage" in globalThis) {
    try {
      globalThis.localStorage.setItem(MOCK_STORAGE_KEY, JSON.stringify(db));
    } catch {
      // Ignore quota/storage errors in private browsing.
    }
  }
}

function parseBody(data: unknown): Record<string, any> {
  if (!data) return {};
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  if (typeof data === "object") {
    return data as Record<string, any>;
  }
  return {};
}

function normalizeRoutePath(config: InternalAxiosRequestConfig): string {
  const rawUrl = config.url ?? "/";
  const withoutOrigin = rawUrl.replace(/^https?:\/\/[^/]+/i, "");
  const pathOnly = withoutOrigin.split("?")[0];
  const strippedPrefix = pathOnly.replace(/^\/api\/v1/, "");
  return strippedPrefix.startsWith("/") ? strippedPrefix : `/${strippedPrefix}`;
}

function getQueryParams(config: InternalAxiosRequestConfig): Record<string, string> {
  const query: Record<string, string> = {};
  const rawUrl = config.url ?? "";
  const queryStart = rawUrl.indexOf("?");
  if (queryStart !== -1) {
    const searchParams = new URLSearchParams(rawUrl.slice(queryStart + 1));
    searchParams.forEach((value, key) => {
      query[key] = value;
    });
  }
  if (config.params && typeof config.params === "object") {
    Object.entries(config.params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        query[key] = String(value);
      }
    });
  }
  return query;
}

function getActiveUser(db: MockDatabase, config: InternalAxiosRequestConfig): MockUser {
  const authHeader =
    (config.headers?.Authorization as string | undefined) ??
    (config.headers?.authorization as string | undefined);

  if (authHeader) {
    const match = authHeader.match(/mock-access-token-(\d+)/);
    if (match) {
      const found = db.users.find((user) => user.user_id === Number(match[1]));
      if (found) return found;
    }
  }

  return db.users[0];
}

function sanitizeUser(user: MockUser) {
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

function buildResponse<T>(
  config: InternalAxiosRequestConfig,
  data: T,
  status = 200
): AxiosResponse<T> {
  return {
    data,
    status,
    statusText: status === 201 ? "Created" : "OK",
    headers: new AxiosHeaders({ "content-type": "application/json" }),
    config,
  };
}

function buildError(
  config: InternalAxiosRequestConfig,
  message: string,
  status = 400
): AxiosError {
  const response = buildResponse(config, { success: false, message }, status);
  return new AxiosError(message, AxiosError.ERR_BAD_REQUEST, config, undefined, response);
}

export async function mockAxiosAdapter(
  config: InternalAxiosRequestConfig
): Promise<AxiosResponse> {
  await new Promise((resolve) => setTimeout(resolve, MOCK_DELAY_MS));

  const method = (config.method ?? "get").toUpperCase();
  const path = normalizeRoutePath(config);
  const body = parseBody(config.data);
  const query = getQueryParams(config);
  const db = readDb();

  // --- AUTH ---
  if (method === "POST" && path === "/auth/login") {
    const identifier = String(body.identifier ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    const user = db.users.find(
      (candidate) =>
        candidate.email.toLowerCase() === identifier ||
        candidate.phone_number.toLowerCase() === identifier
    );

    if (!user || user.password !== password) {
      throw buildError(config, "Invalid email/phone or password", 401);
    }

    return buildResponse(config, {
      success: true,
      message: "Login successful",
      data: {
        accessToken: `mock-access-token-${user.user_id}`,
        refreshToken: `mock-refresh-token-${user.user_id}`,
        user: sanitizeUser(user),
      },
    });
  }

  if (method === "POST" && path === "/auth/register") {
    const fullName = String(body.full_name ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const phoneNumber = String(body.phone_number ?? "").trim();
    const password = String(body.password ?? "");

    if (!fullName || !email || !phoneNumber || !password) {
      throw buildError(config, "Please fill in all required fields", 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw buildError(config, "Invalid email format", 400);
    }

    const exists = db.users.some(
      (candidate) =>
        candidate.email.toLowerCase() === email || candidate.phone_number === phoneNumber
    );
    if (exists) {
      throw buildError(config, "Email or phone number already registered", 409);
    }

    const newUser: MockUser = {
      user_id: db.nextIds.user++,
      full_name: fullName,
      email,
      phone_number: phoneNumber,
      password,
      role: "customer",
      status: "active",
      avatar: null,
      address: null,
    };

    db.users.push(newUser);
    writeDb(db);

    return buildResponse(
      config,
      {
        success: true,
        message: "Register successful",
        data: { user: sanitizeUser(newUser) },
      },
      201
    );
  }

  if (method === "POST" && path === "/auth/forgot-password") {
    const email = String(body.email ?? "").trim();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw buildError(config, "Please enter a valid email address", 400);
    }

    return buildResponse(config, {
      success: true,
      message: `Demo mode: Reset link simulated for ${email}.`,
    });
  }

  if (method === "POST" && path === "/auth/reset-password") {
    const newPassword = String(body.newPassword ?? "");
    if (!newPassword.trim()) {
      throw buildError(config, "New password is required", 400);
    }

    return buildResponse(config, {
      success: true,
      message: "Password reset successfully",
    });
  }

  if (method === "POST" && path === "/auth/logout") {
    return buildResponse(config, {
      success: true,
      message: "Logged out successfully",
    });
  }

  if (method === "POST" && path === "/auth/change-password") {
    const activeUser = getActiveUser(db, config);
    const currentPassword = String(body.currentPassword ?? "");
    const newPassword = String(body.newPassword ?? "");

    if (activeUser.password !== currentPassword) {
      throw buildError(config, "Current password is incorrect", 400);
    }

    if (newPassword.length < 6) {
      throw buildError(config, "New password must be at least 6 characters", 400);
    }

    activeUser.password = newPassword;
    writeDb(db);

    return buildResponse(config, {
      success: true,
      message: "Password changed successfully",
    });
  }

  // --- PROFILE ---
  if (method === "GET" && path === "/profile/me") {
    const activeUser = getActiveUser(db, config);
    return buildResponse(config, {
      message: "Profile fetched successfully",
      data: sanitizeUser(activeUser),
    });
  }

  if (method === "PUT" && path === "/profile/me") {
    const activeUser = getActiveUser(db, config);
    if (body.full_name !== undefined) activeUser.full_name = String(body.full_name).trim() || activeUser.full_name;
    if (body.address !== undefined) activeUser.address = body.address ? String(body.address) : null;
    if (body.avatar !== undefined) activeUser.avatar = body.avatar ? String(body.avatar) : null;
    writeDb(db);

    return buildResponse(config, {
      message: "Profile updated successfully",
      data: sanitizeUser(activeUser),
    });
  }

  // --- PETS ---
  if (method === "GET" && path === "/pets") {
    const activeUser = getActiveUser(db, config);
    const ownerPets = db.pets.filter(
      (pet) => pet.owner_id === activeUser.user_id && !pet.is_deleted
    );
    return buildResponse(config, {
      message: "Pets fetched successfully",
      data: ownerPets,
    });
  }

  const petIdMatch = path.match(/^\/pets\/(\d+)$/);
  if (petIdMatch) {
    const petId = Number(petIdMatch[1]);
    const petIndex = db.pets.findIndex((pet) => pet.pet_id === petId && !pet.is_deleted);

    if (petIndex === -1) {
      throw buildError(config, "Pet not found", 404);
    }

    if (method === "GET") {
      return buildResponse(config, {
        message: "Pet fetched successfully",
        data: db.pets[petIndex],
      });
    }

    if (method === "PUT") {
      const updatedPet: Pet = {
        ...db.pets[petIndex],
        ...body,
        pet_id: db.pets[petIndex].pet_id,
        owner_id: db.pets[petIndex].owner_id,
        updated_at: new Date().toISOString(),
      };
      db.pets[petIndex] = updatedPet;
      writeDb(db);

      return buildResponse(config, {
        message: "Pet updated successfully",
        data: updatedPet,
      });
    }

    if (method === "DELETE") {
      db.pets[petIndex] = {
        ...db.pets[petIndex],
        is_deleted: true,
        updated_at: new Date().toISOString(),
      };
      writeDb(db);

      return buildResponse(config, {
        message: "Pet deleted successfully",
        data: { pet_id: petId },
      });
    }
  }

  if (method === "POST" && path === "/pets") {
    const activeUser = getActiveUser(db, config);
    const now = new Date().toISOString();

    if (!String(body.name ?? "").trim()) {
      throw buildError(config, "Pet name is required", 400);
    }

    const newPet: Pet = {
      pet_id: db.nextIds.pet++,
      owner_id: activeUser.user_id,
      name: String(body.name).trim(),
      sex: body.sex === "female" ? "female" : "male",
      species: body.species ?? null,
      breed: body.breed ?? null,
      birth_date: body.birth_date ?? null,
      weight: body.weight ?? null,
      notes: body.notes ?? null,
      avatar: body.avatar ?? null,
      is_deleted: false,
      created_at: now,
      updated_at: now,
    };

    db.pets.unshift(newPet);
    writeDb(db);

    return buildResponse(
      config,
      {
        message: "Pet created successfully",
        data: newPet,
      },
      201
    );
  }

  // --- CATALOG ---
  if (method === "GET" && path === "/catalog/services") {
    return buildResponse(config, {
      status: 200,
      message: "Services fetched successfully",
      data: db.services,
    });
  }

  const serviceIdMatch = path.match(/^\/catalog\/services\/(\d+)$/);
  if (method === "GET" && serviceIdMatch) {
    const serviceId = Number(serviceIdMatch[1]);
    const service = db.services.find((item) => item.service_id === serviceId);
    return buildResponse(config, {
      status: 200,
      message: "Service fetched successfully",
      data: service ? [service] : [],
    });
  }

  if (method === "GET" && path === "/catalog/medicines") {
    return buildResponse(config, {
      status: 200,
      message: "Medicines fetched successfully",
      data: db.medicines,
    });
  }

  // --- APPOINTMENTS ---
  if (method === "GET" && path === "/appointments") {
    const activeUser = getActiveUser(db, config);
    const ownerPetIds = new Set(
      db.pets
        .filter((pet) => pet.owner_id === activeUser.user_id && !pet.is_deleted)
        .map((pet) => pet.pet_id)
    );
    const ownerAppointments = db.appointments.filter((item) => ownerPetIds.has(item.pet_id));

    return buildResponse(config, {
      status: 200,
      message: "Appointments fetched successfully",
      data: ownerAppointments,
    });
  }

  const appointmentIdMatch = path.match(/^\/appointments\/(\d+)$/);
  if (appointmentIdMatch) {
    const appointmentId = Number(appointmentIdMatch[1]);
    const index = db.appointments.findIndex((item) => item.appointment_id === appointmentId);

    if (index === -1) {
      throw buildError(config, "Appointment not found", 404);
    }

    if (method === "GET") {
      return buildResponse(config, {
        status: 200,
        message: "Appointment fetched successfully",
        data: [db.appointments[index]],
      });
    }

    if (method === "PUT") {
      const updatedAppointment: Appointment = {
        ...db.appointments[index],
        ...body,
        appointment_id: db.appointments[index].appointment_id,
        updated_at: new Date().toISOString(),
      };
      db.appointments[index] = updatedAppointment;
      writeDb(db);

      return buildResponse(config, {
        status: 200,
        message: "Appointment updated successfully",
        data: [updatedAppointment],
      });
    }
  }

  if (method === "POST" && path === "/appointments") {
    const now = new Date().toISOString();
    const newAppointment: Appointment = {
      appointment_id: db.nextIds.appointment++,
      pet_id: Number(body.pet_id),
      service_id: Number(body.service_id),
      staff_id: body.staff_id ?? 2,
      appointment_date: String(body.appointment_date),
      start_time: String(body.start_time),
      end_time: String(body.end_time),
      status: "pending",
      note: body.note ?? null,
      service_price: Number(body.service_price ?? 0),
      created_at: now,
      updated_at: now,
    };

    db.appointments.unshift(newAppointment);
    writeDb(db);

    return buildResponse(
      config,
      {
        status: 201,
        message: "Appointment created successfully",
        data: [newAppointment],
      },
      201
    );
  }

  // --- MEDICAL RECORDS & PRESCRIPTIONS ---
  if (method === "GET" && path === "/medical-records/search") {
    const appointmentId = Number(query.appointmentId);
    const records = Number.isFinite(appointmentId)
      ? db.medicalRecords.filter((record) => record.appointment_id === appointmentId)
      : db.medicalRecords;

    return buildResponse(config, {
      status: 200,
      message: "Medical records fetched successfully",
      data: records,
    });
  }

  if (method === "GET" && path === "/prescriptions/search") {
    const recordId = Number(query.recordId);
    const prescriptions = Number.isFinite(recordId)
      ? db.prescriptions.filter((prescription) => prescription.record_id === recordId)
      : db.prescriptions;

    return buildResponse(config, {
      status: 200,
      message: "Prescriptions fetched successfully",
      data: prescriptions,
    });
  }

  throw buildError(config, `Mock endpoint not implemented: ${method} ${path}`, 404);
}
