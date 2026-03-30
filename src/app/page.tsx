"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Users,
  Router,
  Satellite,
  Wifi,
  Smartphone,
  Search,
  Bell,
  ArrowUpRight,
  CalendarClock,
  CircleAlert,
  BadgeEuro,
  Package,
  ShieldCheck,
  ChevronRight,
  Activity,
  FileText,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

const modules = [
  { label: "Dashboard", icon: LayoutGrid, active: true },
  { label: "Clientes", icon: Users },
  { label: "Servicios", icon: Wifi },
  { label: "SIM", icon: Smartphone },
  { label: "Equipos", icon: Router },
  { label: "Starlink", icon: Satellite },
  { label: "Cobros", icon: BadgeEuro },
  { label: "Documentos", icon: FileText },
];

const metrics = [
  {
    label: "Servicios activos",
    value: 128,
    note: "+6 este mes",
    icon: Activity,
  },
  {
    label: "SIM libres",
    value: 34,
    note: "5 reservadas",
    icon: Smartphone,
  },
  {
    label: "Equipos disponibles",
    value: 19,
    note: "3 en revisión",
    icon: Package,
  },
  {
    label: "Cobros pendientes",
    value: "€1.240",
    note: "8 vencen esta semana",
    icon: BadgeEuro,
  },
];

const services = [
  {
    id: "SRV-0214",
    cliente: "Casa Rural La Llanta",
    tipo: "Fibra",
    operador: "Movistar",
    equipo: "TP-Link Archer",
    estado: "Activo",
    fecha: "12/04/2026",
  },
  {
    id: "SRV-0215",
    cliente: "Eventos Presa de las Niñas",
    tipo: "Starlink",
    operador: "Starlink",
    equipo: "Kit Standard",
    estado: "Pend. devolución",
    fecha: "29/05/2026",
  },
  {
    id: "SRV-0216",
    cliente: "Taller Carmelo",
    tipo: "SIM",
    operador: "Vodafone",
    equipo: "Huawei B535",
    estado: "Reservado",
    fecha: "03/04/2026",
  },
  {
    id: "SRV-0217",
    cliente: "FSE Distribuciones",
    tipo: "SIM",
    operador: "Orange",
    equipo: "ZTE 4G",
    estado: "Activo",
    fecha: "18/04/2026",
  },
];

const equipment = [
  {
    code: "EQ-0081",
    marca: "TP-Link",
    modelo: "Archer MR600",
    ssid: "CanariasSmart-04",
    estado: "Entregado",
  },
  {
    code: "EQ-0082",
    marca: "Huawei",
    modelo: "B535",
    ssid: "RuralNet-02",
    estado: "Stock",
  },
  {
    code: "EQ-0083",
    marca: "Starlink",
    modelo: "Standard",
    ssid: "STARLINK-CAMP",
    estado: "Reservado",
  },
];

const stateStyles: Record<string, string> = {
  Activo: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Reservado: "bg-amber-50 text-amber-700 border-amber-200",
  "Pend. devolución": "bg-rose-50 text-rose-700 border-rose-200",
  Entregado: "bg-sky-50 text-sky-700 border-sky-200",
  Stock: "bg-zinc-100 text-zinc-700 border-zinc-200",
};

export default function DisenoMinimalistaAppGestionLineas() {
  const [search, setSearch] = useState("");

  const filteredServices = useMemo(() => {
    const term = search.toLowerCase().trim();
    if (!term) return services;
    return services.filter((item) =>
      [item.id, item.cliente, item.tipo, item.operador, item.equipo, item.estado]
        .join(" ")
        .toLowerCase()
        .includes(term)
    );
  }, [search]);

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <div className="grid min-h-screen lg:grid-cols-[260px_1fr]">
        <aside className="border-r border-zinc-200 bg-white/80 backdrop-blur">
          <div className="flex h-20 items-center gap-3 border-b border-zinc-200 px-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-900 text-white shadow-sm">
              <Wifi className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-zinc-500">Panel interno</p>
              <h1 className="text-lg font-semibold tracking-tight">Gestión de Líneas</h1>
            </div>
          </div>

          <nav className="space-y-1 p-4">
            {modules.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left transition ${
                    item.active
                      ? "bg-zinc-900 text-white shadow-sm"
                      : "text-zinc-600 hover:bg-zinc-100"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </span>
                  <ChevronRight className="h-4 w-4 opacity-60" />
                </button>
              );
            })}
          </nav>

          <div className="p-4 pt-2">
            <Card className="rounded-3xl border-zinc-200 bg-zinc-900 text-white shadow-sm">
              <CardContent className="p-5">
                <div className="mb-4 flex items-center gap-3">
                  <ShieldCheck className="h-5 w-5" />
                  <p className="text-sm font-medium">Resumen operativo</p>
                </div>
                <div className="space-y-3 text-sm text-zinc-300">
                  <div className="flex items-center justify-between">
                    <span>Devoluciones hoy</span>
                    <span className="font-semibold text-white">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Cambios ICC</span>
                    <span className="font-semibold text-white">2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Incidencias abiertas</span>
                    <span className="font-semibold text-white">1</span>
                  </div>
                </div>
                <Button className="mt-5 w-full rounded-2xl bg-white text-zinc-900 hover:bg-zinc-100">
                  Nuevo servicio
                </Button>
              </CardContent>
            </Card>
          </div>
        </aside>

        <main className="p-4 md:p-6 lg:p-8">
          <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm text-zinc-500">Vista general</p>
              <h2 className="text-3xl font-semibold tracking-tight">Dashboard operativo</h2>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-[280px]">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar cliente, servicio, equipo..."
                  className="h-11 rounded-2xl border-zinc-200 bg-white pl-10 shadow-sm"
                />
              </div>
              <Button variant="outline" className="h-11 rounded-2xl border-zinc-200 bg-white shadow-sm">
                <CalendarClock className="mr-2 h-4 w-4" />
                Próximas fechas
              </Button>
              <Button className="h-11 rounded-2xl bg-zinc-900 text-white shadow-sm hover:bg-zinc-800">
                <ArrowUpRight className="mr-2 h-4 w-4" />
                Crear registro
              </Button>
            </div>
          </div>

          <section className="mb-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                >
                  <Card className="rounded-3xl border-zinc-200 bg-white shadow-sm">
                    <CardContent className="p-5">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="rounded-2xl bg-zinc-100 p-3">
                          <Icon className="h-5 w-5 text-zinc-700" />
                        </div>
                        <Badge variant="outline" className="rounded-full border-zinc-200 text-zinc-600">
                          Hoy
                        </Badge>
                      </div>
                      <p className="text-sm text-zinc-500">{item.label}</p>
                      <div className="mt-1 text-3xl font-semibold tracking-tight">{item.value}</div>
                      <p className="mt-2 text-sm text-zinc-500">{item.note}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </section>

          <section className="grid gap-6 xl:grid-cols-[1.5fr_0.95fr]">
            <Card className="rounded-[28px] border-zinc-200 bg-white shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 p-6 pb-3">
                <div>
                  <CardTitle className="text-xl tracking-tight">Servicios recientes</CardTitle>
                  <p className="mt-1 text-sm text-zinc-500">
                    Listado limpio para gestionar fibra, SIM y Starlink.
                  </p>
                </div>
                <Button variant="outline" className="rounded-2xl border-zinc-200 bg-white">
                  Ver todos
                </Button>
              </CardHeader>
              <CardContent className="p-3 pt-0 md:p-6 md:pt-0">
                <div className="overflow-hidden rounded-3xl border border-zinc-200">
                  <div className="hidden grid-cols-7 gap-4 border-b border-zinc-200 bg-zinc-50 px-4 py-3 text-xs font-semibold uppercase tracking-wide text-zinc-500 md:grid">
                    <div>Servicio</div>
                    <div className="col-span-2">Cliente</div>
                    <div>Tipo</div>
                    <div>Operador</div>
                    <div>Equipo</div>
                    <div>Estado</div>
                  </div>

                  <div className="divide-y divide-zinc-200">
                    {filteredServices.map((item) => (
                      <div key={item.id} className="px-4 py-4 transition hover:bg-zinc-50">
                        <div className="grid gap-3 md:grid-cols-7 md:items-center">
                          <div>
                            <p className="text-sm font-semibold text-zinc-900">{item.id}</p>
                            <p className="text-xs text-zinc-500">{item.fecha}</p>
                          </div>
                          <div className="md:col-span-2">
                            <p className="text-sm font-medium text-zinc-800">{item.cliente}</p>
                          </div>
                          <div>
                            <Badge variant="outline" className="rounded-full border-zinc-200 bg-white text-zinc-700">
                              {item.tipo}
                            </Badge>
                          </div>
                          <div className="text-sm text-zinc-600">{item.operador}</div>
                          <div className="text-sm text-zinc-600">{item.equipo}</div>
                          <div>
                            <span
                              className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
                                stateStyles[item.estado] || "bg-zinc-100 text-zinc-700 border-zinc-200"
                              }`}
                            >
                              {item.estado}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6">
              <Card className="rounded-[28px] border-zinc-200 bg-white shadow-sm">
                <CardHeader className="p-6 pb-3">
                  <CardTitle className="text-xl tracking-tight">Equipos</CardTitle>
                  <p className="mt-1 text-sm text-zinc-500">
                    Búsqueda pensada para IMEI, serie, SSID, marca y modelo.
                  </p>
                </CardHeader>
                <CardContent className="space-y-3 p-6 pt-0">
                  {equipment.map((item) => (
                    <div
                      key={item.code}
                      className="rounded-3xl border border-zinc-200 bg-zinc-50 p-4"
                    >
                      <div className="mb-3 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-zinc-900">{item.code}</p>
                          <p className="text-sm text-zinc-600">
                            {item.marca} · {item.modelo}
                          </p>
                        </div>
                        <span
                          className={`inline-flex rounded-full border px-3 py-1 text-xs font-medium ${
                            stateStyles[item.estado] || "bg-zinc-100 text-zinc-700 border-zinc-200"
                          }`}
                        >
                          {item.estado}
                        </span>
                      </div>
                      <div className="rounded-2xl bg-white px-3 py-2 text-sm text-zinc-600 shadow-sm">
                        SSID: <span className="font-medium text-zinc-900">{item.ssid}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card className="rounded-[28px] border-zinc-200 bg-white shadow-sm">
                <CardHeader className="p-6 pb-3">
                  <CardTitle className="text-xl tracking-tight">Alertas del día</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 p-6 pt-0">
                  {[
                    "2 servicios requieren devolución esta semana",
                    "1 equipo marcado como averiado",
                    "3 cobros vencen en 48 horas",
                  ].map((alert) => (
                    <div
                      key={alert}
                      className="flex items-start gap-3 rounded-3xl border border-zinc-200 bg-zinc-50 p-4"
                    >
                      <div className="rounded-2xl bg-white p-2 shadow-sm">
                        <CircleAlert className="h-4 w-4 text-zinc-700" />
                      </div>
                      <p className="text-sm text-zinc-700">{alert}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
