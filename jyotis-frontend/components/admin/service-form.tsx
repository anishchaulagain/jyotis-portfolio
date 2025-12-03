"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import api from "@/lib/api";
import { toast } from "sonner";

interface SubService {
  name: string;
  description: string;
  price: number;
  image?: string;
}

interface ServiceFormProps {
  initialData?: {
    _id?: string;
    title: string;
    description: string;
    icon?: string;
    children: SubService[];
  };
  isEditing?: boolean;
}

export default function ServiceForm({ initialData, isEditing = false }: ServiceFormProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    description: initialData?.description || "",
    children: initialData?.children || [],
  });

  const handleSubServiceChange = (index: number, field: keyof SubService, value: string | number) => {
    const newChildren = [...formData.children];
    newChildren[index] = { ...newChildren[index], [field]: value };
    setFormData({ ...formData, children: newChildren });
  };

  const addSubService = () => {
    setFormData({
      ...formData,
      children: [...formData.children, { name: "", description: "", price: 0, image: "" }],
    });
  };

  const removeSubService = (index: number) => {
    const newChildren = formData.children.filter((_, i) => i !== index);
    setFormData({ ...formData, children: newChildren });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isEditing && initialData?._id) {
        await api.put(`/services/${initialData._id}`, formData);
        toast.success("Service updated successfully");
      } else {
        await api.post("/services", formData);
        toast.success("Service created successfully");
      }
      router.push("/admin/services");
      router.refresh();
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="title">Title</Label>
          <Input
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            required
          />
        </div>


      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold">Sub-services</h3>
          <Button type="button" variant="outline" size="sm" onClick={addSubService}>
            <Plus className="mr-2 h-4 w-4" /> Add Sub-service
          </Button>
        </div>

        {formData.children.map((sub, index) => (
          <Card key={index}>
            <CardContent className="pt-6 space-y-4">
              <div className="flex justify-between items-start">
                <h4 className="text-sm font-medium">Sub-service {index + 1}</h4>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:text-destructive"
                  onClick={() => removeSubService(index)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input
                    value={sub.name}
                    onChange={(e) => handleSubServiceChange(index, "name", e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label>Price</Label>
                  <Input
                    type="number"
                    value={sub.price}
                    onChange={(e) => handleSubServiceChange(index, "price", parseFloat(e.target.value))}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Description</Label>
                  <Input
                    value={sub.description}
                    onChange={(e) => handleSubServiceChange(index, "description", e.target.value)}
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label>Image URL</Label>
                  <Input
                    value={sub.image || ""}
                    onChange={(e) => handleSubServiceChange(index, "image", e.target.value)}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button type="submit" disabled={loading}>
        {loading ? "Saving..." : isEditing ? "Update Service" : "Create Service"}
      </Button>
    </form>
  );
}
