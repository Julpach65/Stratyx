// ============================================================
// STRATYX Risk Intelligence — TypeScript Type Definitions
// ============================================================

export type RiskLevel = "low" | "medium" | "high";
export type RiskCategory = "financial" | "operational" | "technological" | "reputational";
export type AlertSeverity = "critical" | "high" | "medium" | "low";
export type AlertStatus = "active" | "acknowledged" | "closed";
export type UserRole = "admin" | "analyst_senior" | "analyst" | "viewer";
export type UserStatus = "active" | "inactive" | "suspended";

export interface RiskScores {
    global: number;
    financial: number;
    operational: number;
    technological: number;
    reputational: number;
}

export interface Company {
    id: string;
    legalName: string;
    tradeName?: string;
    taxId?: string;
    country: string;
    industry: string;
    subSector?: string;
    foundedYear: number;
    employeeCount: number;
    revenue: number; // USD millions
    currency: string;
    website?: string;
    linkedin?: string;
    description?: string;
    scores: RiskScores;
    riskLevel: RiskLevel;
    lastEvaluated: Date;
    createdAt: Date;
    assignedAnalystId?: string;
}

export interface Evaluation {
    id: string;
    companyId: string;
    evaluatorId: string;
    evaluatorName: string;
    date: Date;
    scores: RiskScores;
    riskLevel: RiskLevel;
    observations: string;
    status: "complete" | "draft";
}

export interface Alert {
    id: string;
    companyId: string;
    companyName: string;
    severity: AlertSeverity;
    type: RiskCategory;
    title: string;
    description: string;
    createdAt: Date;
    status: AlertStatus;
    assignedTo: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    department: string;
    lastLogin: Date;
    status: UserStatus;
    avatar?: string;
}

export interface ScoringVariable {
    id: string;
    category: RiskCategory;
    name: string;
    description: string;
    weight: number; // 0-100, categorical weights must sum to 100
    categoryWeight: number; // how much the category contributes to global score
    threshold: string;
    dataType: "percentage" | "ratio" | "count" | "boolean" | "score";
    enabled: boolean;
}

export interface FinancialMetric {
    metric: string;
    unit?: string;
    values: { year: number; value: number }[];
    trend: "up" | "down" | "stable";
}

export interface TimeseriesPoint {
    date: string;
    financial: number;
    operational: number;
    technological: number;
    reputational: number;
    global: number;
}

export interface KPICard {
    label: string;
    value: string | number;
    subtitle?: string;
    trend?: { direction: "up" | "down"; value: string };
    riskLevel?: RiskLevel;
}
