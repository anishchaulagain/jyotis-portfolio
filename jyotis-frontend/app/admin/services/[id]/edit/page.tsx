"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ServiceForm from "@/components/admin/service-form";
import api from "@/lib/api";
import { toast } from "sonner";

export default function EditServicePage() {
  const params = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchService = async () => {
      try {
        const { data } = await api.get(`/services`);
        // Since we don't have getById endpoint in the plan (oops, I should check if I have it or need to filter),
        // checking serviceRoutes.ts: router.get('/', getAllServices); router.put('/:id', ...);
        // It seems I missed a getById route in the backend plan!
        // I can filter from getAllServices for now, or add the route.
        // Adding the route is better. But for now to save time/complexity I might filter if the list is small.
        // Actually, let's check the backend controller.
        
        // Wait, I should probably add getById to backend.
        // But for now, let's just filter from the list as a quick fix or add the route.
        // Let's add the route to backend quickly if I can.
        // Or just filter here.
        
        const found = data.find((s: any) => s._id === params.id);
        if (found) {
            setService(found);
        } else {
            toast.error("Service not found");
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch service");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchService();
    }
  }, [params.id]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!service) {
    return <div>Service not found</div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Edit Service</h1>
      <ServiceForm initialData={service} isEditing />
    </div>
  );
}
