
"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Check,
  Loader2,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";

type Service = {
  _id: string;
  serviceName: string;
  category: string;
  description: string;
  price: number;
  location: string;
  images?: string[];
  vendorId: string;
  status: "pending" | "approved" | "rejected";
  createdAt?: string;
};

const API = "https://wedplan-server-b3ex.onrender.com/api/services";

export default function ManageServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchServices = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        status,
        search,
        limit: "50",
      });

      const response = await fetch(`${API}/admin/all?${params}`, {
        credentials: "include",
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to load services");
      }

      setServices(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, [status, search]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  async function updateServiceStatus(
    id: string,
    newStatus: Service["status"]
  ) {
    setProcessing(id);
    setError("");
    setMessage("");
    setConfirmDeleteId(null);

    try {
      const response = await fetch(`${API}/${id}/review`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Status update failed");
      }

      setMessage(`Service status changed to ${newStatus}.`);
      await fetchServices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Status update failed");
    } finally {
      setProcessing(null);
    }
  }

  async function deleteService(id: string) {
    setProcessing(id);
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API}/admin/${id}`, {
        method: "DELETE",
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete service");
      }

      setMessage("Service deleted successfully.");
      setConfirmDeleteId(null);
      await fetchServices();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
    } finally {
      setProcessing(null);
    }
  }

  return (
    <main className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-[#8b735b]">Administration</p>
          <h1 className="text-3xl font-semibold tracking-tight">
            Manage Services
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Search, review, update, and remove vendor services.
          </p>
        </div>

        <button
          onClick={fetchServices}
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-muted disabled:opacity-50"
        >
          <RefreshCw className="size-4" />
          Refresh
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by service, category, location, or vendor ID..."
            className="w-full rounded-lg border bg-background py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-[#a47d52]"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["pending", "approved", "rejected", "all"].map((item) => (
          <button
            key={item}
            onClick={() => setStatus(item)}
            className={`rounded-full border px-4 py-2 text-sm capitalize transition ${
              status === item
                ? "border-[#a47d52] bg-[#a47d52] text-white"
                : "hover:bg-muted"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {message && (
        <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-800">
          {message}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-20">
          <Loader2 className="size-5 animate-spin" />
          <span>Loading services...</span>
        </div>
      ) : services.length === 0 ? (
        <div className="rounded-xl border border-dashed p-12 text-center">
          <h2 className="text-lg font-medium">No services found</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Try another search or status filter.
          </p>
        </div>
      ) : (
        <>
          <p className="text-sm text-muted-foreground">
            Showing {services.length} service(s)
          </p>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service._id}
                className="overflow-hidden rounded-xl border bg-card"
              >
                {service.images?.[0] ? (
                  <img
                    src={service.images[0]}
                    alt={service.serviceName}
                    className="h-48 w-full object-cover"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center bg-muted text-sm text-muted-foreground">
                    No image
                  </div>
                )}

                <div className="space-y-3 p-5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-semibold">{service.serviceName}</h2>
                    <span className="rounded-full bg-muted px-2 py-1 text-xs capitalize">
                      {service.status}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground">
                    {service.category} · {service.location}
                  </p>

                  <p className="line-clamp-3 text-sm">
                    {service.description}
                  </p>

                  <p className="text-lg font-semibold">
                    ৳{service.price.toLocaleString("en-BD")}
                  </p>

                  <p className="break-all text-xs text-muted-foreground">
                    Vendor: {service.vendorId}
                  </p>

                  <div className="space-y-2 border-t pt-3">
                    <label
                      htmlFor={`status-${service._id}`}
                      className="text-xs font-medium text-muted-foreground"
                    >
                      Change service status
                    </label>

                    <select
                      id={`status-${service._id}`}
                      value={service.status}
                      disabled={processing !== null}
                      onChange={(event) =>
                        updateServiceStatus(
                          service._id,
                          event.target.value as Service["status"]
                        )
                      }
                      className="w-full rounded-lg border bg-background px-3 py-2 text-sm capitalize disabled:opacity-50"
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>

                  {service.status === "pending" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() =>
                          updateServiceStatus(service._id, "approved")
                        }
                        disabled={processing !== null}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#526b53] px-3 py-2 text-sm text-white hover:opacity-90 disabled:opacity-50"
                      >
                        {processing === service._id ? (
                          <Loader2 className="size-4 animate-spin" />
                        ) : (
                          <Check className="size-4" />
                        )}
                        Approve
                      </button>

                      <button
                        onClick={() =>
                          updateServiceStatus(service._id, "rejected")
                        }
                        disabled={processing !== null}
                        className="flex flex-1 items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm hover:bg-muted disabled:opacity-50"
                      >
                        <X className="size-4" />
                        Reject
                      </button>
                    </div>
                  )}

                  <div className="border-t pt-3">
                    {confirmDeleteId === service._id ? (
                      <div className="space-y-2">
                        <p className="text-sm text-red-600">
                          Delete this service permanently?
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={() => deleteService(service._id)}
                            disabled={processing !== null}
                            className="flex-1 rounded-lg bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700 disabled:opacity-50"
                          >
                            {processing === service._id
                              ? "Deleting..."
                              : "Confirm delete"}
                          </button>
                          <button
                            onClick={() => setConfirmDeleteId(null)}
                            disabled={processing !== null}
                            className="rounded-lg border px-3 py-2 text-sm hover:bg-muted"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(service._id)}
                        disabled={processing !== null}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                      >
                        <Trash2 className="size-4" />
                        Delete service
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
