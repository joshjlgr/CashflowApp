import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export default function BudgetForm({ open, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", monthly_limit: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ ...form, monthly_limit: parseFloat(form.monthly_limit) });
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>New Budget Category</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label>Category Name</Label>
            <Input
              placeholder="e.g. Groceries"
              value={form.name}
              onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Monthly Limit ($)</Label>
            <Input
              type="number"
              step="0.01"
              min="1"
              placeholder="500.00"
              value={form.monthly_limit}
              onChange={(e) => setForm(prev => ({ ...prev, monthly_limit: e.target.value }))}
              required
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" className="flex-1" onClick={onClose}>Cancel</Button>
            <Button type="submit" className="flex-1">Create Budget</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}