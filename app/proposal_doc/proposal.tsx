"use client";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { format } from "date-fns";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import {
  Calendar as CalendarIcon,
  Link,
  MessageCircle,
  UserRoundSearch,
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { FormSchema, ProposalForm } from "./schema";
import {
  executive,
  leadgenerator,
  payment,
  ppt,
  statename,
  teamlead,
} from "./constants";
import { Switch } from "@/components/ui/switch";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";

export default function Proposal() {
  const form = ProposalForm({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      deliveryDt: new Date(),
      docId: 0,
      customerName: "",
      mobile: "",
      city: "",
      state: "",
      project: "",
      architect: "",
      executive: "",
      leadGenerator: "",
      teamLead: "",
      crmId: "",
      remarks: "",
      payment: "",
      orc: "",
      ppt: [],
      isActive: false,
    },
  });
  const active = form.watch("isActive");

  function onSubmit(values: z.infer<typeof FormSchema>) {
    try {
      console.log(values);
      toast("Saved Successfully");
      form.reset({
        deliveryDt: new Date(),
        docId: 0,
        customerName: "",
        mobile: "",
        city: "",
        state: "",
        project: "",
        architect: "",
        executive: "",
        leadGenerator: "",
        teamLead: "",
        crmId: "",
        remarks: "",
        payment: "",
        orc: "",
        ppt: [],
        isActive: false,
      });
    } catch (error) {
      console.error("Form submission error", error);
      toast.error("Failed to submit the form. Please try again.");
    }
  }

  return (
    <Card className=" px-4 py-6">
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-8 max-w-4xl mx-auto p-4 "
        >
          <Label>
            DocID:<span className="font-semibold text-base">35547</span>
          </Label>

          <FormField
            control={form.control}
            name="customerName"
            render={({ field }) => (
              <FormItem className="w-full">
                <FormLabel>Customer Name</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col md:flex-row gap-4 -mt-4">
            <FormField
              control={form.control}
              name="mobile"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Mobile</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>City</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="state"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>State</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {statename.map((s) => (
                        <SelectItem key={s} value={s}>
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4 -mt-4">
            <FormField
              control={form.control}
              name="project"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Project</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="architect"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Architect</FormLabel>
                  <FormControl>
                    <Input type="text" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4 -mt-4">
            <FormField
              control={form.control}
              name="leadGenerator"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Lead Generator</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {leadgenerator.map((leadG) => (
                        <SelectItem key={leadG} value={leadG}>
                          {leadG}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="executive"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Executive</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {executive.map((exec) => (
                        <SelectItem key={exec} value={exec}>
                          {exec}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="teamLead"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Team Lead</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {teamlead.map((tl) => (
                        <SelectItem key={tl} value={tl}>
                          {tl}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4 -mt-4">
            <FormField
              control={form.control}
              name="crmId"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>CRM ID</FormLabel>
                  <FormControl>
                    <InputGroup>
                      <InputGroupInput placeholder="Search..." />
                      <InputGroupAddon align="inline-end">
                        <UserRoundSearch />
                      </InputGroupAddon>
                    </InputGroup>
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="deliveryDt"
              render={({ field }) => (
                <FormItem className="flex flex-col w-full">
                  <FormLabel>Expected Delivery Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                      />
                    </PopoverContent>
                  </Popover>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <div className="flex flex-col md:flex-row gap-4 -mt-4">
            <FormField
              control={form.control}
              name="orc"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>ORC</FormLabel>
                  <FormControl>
                    <Input placeholder="" type="" {...field} />
                  </FormControl>

                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="payment"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Payment</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl className="w-full">
                      <SelectTrigger>
                        <SelectValue placeholder="" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {payment.map((mode) => (
                        <SelectItem key={mode} value={mode}>
                          {mode}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          <FormField
            control={form.control}
            name="remarks"
            render={({ field }) => (
              <FormItem className="w-full -mt-4">
                <FormLabel>Remarks</FormLabel>
                <FormControl>
                  <Input placeholder="" type="" {...field} />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="ppt"
            render={() => (
              <FormItem className="rounded-md -mt-4">
                <FormLabel>Show in PPT</FormLabel>
                <div className="grid grid-cols-3 md:grid-cols-6 mt-2 ">
                  {ppt.map((item) => (
                    <FormField
                      key={item}
                      control={form.control}
                      name="ppt"
                      render={({ field }) => (
                        <FormItem
                          key={item}
                          className="flex  gap-2 mt-2 space-y-0"
                        >
                          <FormControl>
                            <Checkbox {...field} />
                          </FormControl>
                          <FormLabel className="font-normal">{item}</FormLabel>
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div className="flex flex-row justify-between gap-14">
              <div className="flex items-start gap-4 ">
                <MessageCircle className="h-6 w-6" />
                <Link className="h-6 w-6" />
              </div>

              <FormField
                control={form.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex">
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                        className="mt-1"
                      />
                    </FormControl>
                    <div
                      className={`  text-sm items-center ${
                        active
                          ? "bg-none text-primary "
                          : "bg-none text-primary "
                      }`}
                    >
                      {active ? "Active" : "Inactive"}
                    </div>
                  </FormItem>
                )}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button className="w-30 bg-primary text-secondary">Save</Button>
              <Button variant="outline" className="w-30">
                Cancel
              </Button>
            </div>
          </div>
        </form>
      </Form>
    </Card>
  );
}
