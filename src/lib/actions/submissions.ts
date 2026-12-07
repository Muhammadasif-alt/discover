"use server";

import {
  submissionDeleteSchema,
  submissionStatusLabels,
  submissionStatusSchema,
  submissionUpdateSchema,
} from "@/lib/schemas/submission";

import { defineAction } from "./shared";
import { ActionError } from "./types";

export const updateSubmission = defineAction(submissionUpdateSchema, async (input, { supabase }) => {
  const { id, ...fields } = input;
  const { error } = await supabase
    .from("submissions")
    .update({
      first_name: fields.firstName,
      last_name: fields.lastName,
      email: fields.email,
      phone: fields.phone,
      service: fields.service,
      message: fields.message,
      status: fields.status,
      notes: fields.notes,
    })
    .eq("id", id);
  if (error) throw new ActionError(error.message);

  return { success: true, message: "Submission updated." };
});

export const setSubmissionStatus = defineAction(submissionStatusSchema, async ({ id, status }, { supabase }) => {
  const { error } = await supabase.from("submissions").update({ status }).eq("id", id);
  if (error) throw new ActionError(error.message);

  const label = submissionStatusLabels[status];
  return { success: true, message: `Marked as ${label}.` };
});

export const deleteSubmission = defineAction(submissionDeleteSchema, async ({ id }, { supabase }) => {
  const { error } = await supabase.from("submissions").delete().eq("id", id);
  if (error) throw new ActionError(error.message);

  return { success: true, message: "Submission deleted.", redirectTo: "/admin/submissions" };
});
