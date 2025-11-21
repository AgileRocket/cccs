"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface ApplicationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApplicationDialog({ open, onOpenChange }: ApplicationDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-heading font-semibold text-cccs-gray-dark">
            CCS Applications
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3 py-4">
          <Button
            asChild
            className="w-full bg-cccs-purple-primary hover:bg-cccs-purple-accent text-white py-6 text-base font-semibold cursor-pointer"
          >
            <a href="#" target="_blank" rel="noopener noreferrer" className="cursor-pointer">
              K - 6th Application
            </a>
          </Button>
          <Button
            asChild
            className="w-full bg-cccs-purple-primary hover:bg-cccs-purple-accent text-white py-6 text-base font-semibold cursor-pointer"
          >
            <a href="#" target="_blank" rel="noopener noreferrer" className="cursor-pointer">
              7th - 12th Application
            </a>
          </Button>
          <Button
            onClick={() => onOpenChange(false)}
            variant="ghost"
            className="w-full py-6 text-base font-semibold text-gray-600 hover:text-gray-800 cursor-pointer"
          >
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
