import { useForm } from "react-hook-form";
import z from "zod";
import { executive, leadgenerator, payment, ppt, statename, teamlead } from "./constants";



export const FormSchema = z.object({
  docId:z.number(),
  customerName: z
    .string()
    .min(1, { message: "Customer name is required." }),

  mobile: z
    .string()
    .min(10, { message: "Enter a valid 10-digit mobile number." }),

  city: z
    .string()
    .min(1, { message: "City is required." }),

  state: z
  .enum(statename, { message: "Please select a state." }),
    

  project: z
    .string()
    .min(1, { message: "Project name cannot be empty." }),

  architect: z
    .string()
    .min(1, { message: "Architect name cannot be empty." }),

  leadGenerator: z
    .enum(leadgenerator, { message: "Please select Lead Generator." }),

  executive: z
    .enum(executive, { message: "Please select  Executive." }),

  teamLead: z
    .enum(teamlead, { message: "Please select Team Lead." }),

  crmId: z
    .string()
    .optional(),

  deliveryDt: z
    .date({ message : "Please select date." }),

  orc: z
    .string()
    .min(1, { message: "Orc is required." }),

  payment: z
    .enum(payment, { message: "Please select a Payment Mode." }),

  remarks: z
    .string()
    .min(1, { message: "Remarks is required." }),

  ppt: z
  .array(z.string())
  .optional(),

  isActive: z.boolean(),
});

export const ProposalForm = useForm<z.infer<typeof FormSchema>>