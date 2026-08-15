// src/types/index.ts

// --- Tipos base del dominio ---

export type DepartmentName =
  | "Tecnología"
  | "Recursos Humanos"
  | "Finanzas"
  | "Operaciones"
  | "Ventas";

export type EmployeeRole = "admin" | "hr" | "employee";

export type EmployeeStatus = "active" | "inactive" | "on_leave";

export type DepartmentStatus = "activo" | "inactivo";

// --- Entidad principal ---

export interface Employee {
  id: number;
  name: string;
  email: string;
  position: string;
  department: DepartmentName;
  salary: number;
  hireDate: string; // ISO 8601: "2024-01-15"
  status: EmployeeStatus;
  role: EmployeeRole;
  avatarUrl?: string;
  phone?: string;
}

// --- Entidad Departamento ---

export interface Department {
  id: number;
  nombre: string;
  encargado: string;
  cantidadEmpleados: number;
  presupuesto: number; // presupuesto en la moneda local
  ubicacion: string;
  estado: DepartmentStatus;
}

export type CreateDepartmentDto = Omit<Department, "id">;
export type UpdateDepartmentDto = Partial<CreateDepartmentDto>;

// --- Tipos para creación y actualización ---

export type CreateEmployeeDto = Omit<Employee, "id">;
export type UpdateEmployeeDto = Partial<CreateEmployeeDto>;

// --- Tipos de autenticación ---

export interface User {
  id: number;
  name: string;
  email: string;
  role: EmployeeRole;
  token: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

// --- Tipos de respuesta de la API ---

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// --- Tipos de navegación ---

export interface NavItem {
  label: string;
  path: string;
  icon: string;
  allowedRoles: EmployeeRole[];
}
