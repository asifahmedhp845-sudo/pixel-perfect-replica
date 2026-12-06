import { useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { bookingSchema, localDate, type Booking } from "@/lib/booking";
import { requestTestDrive } from "@/lib/booking.functions";
import { vehicles } from "@/lib/vehicles";
export function BookingSection({ selected = "" }: { selected?: string }) {
  const submit = useServerFn(requestTestDrive);
  const [values, setValues] = useState({ name: "", email: "", vehicle: selected, date: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (pending) return;
    const result = bookingSchema().safeParse(values);
    if (!result.success) {
      const next: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const key = String(issue.path[0]);
        next[key] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setPending(true);
    try {
      await submit({ data: result.data as Booking });
      setSuccess(true);
    } catch {
      setErrors({ form: "We could not save your request. Please try again." });
    } finally {
      setPending(false);
    }
  }
  function field(key: "name" | "email" | "date", label: string, type: string, placeholder: string) {
    return (
      <div className="field">
        <label htmlFor={`booking-${key}`}>{label}</label>
        <input
          id={`booking-${key}`}
          name={key}
          type={type}
          placeholder={placeholder}
          value={values[key]}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
          aria-invalid={Boolean(errors[key])}
          aria-describedby={errors[key] ? `error-${key}` : undefined}
          {...(key === "date" ? { min: localDate() } : {})}
          maxLength={key === "name" ? 100 : 254}
          autoComplete={key === "name" ? "name" : key === "email" ? "email" : "off"}
        />
        {errors[key] && (
          <div id={`error-${key}`} className="field-error">
            {errors[key]}
          </div>
        )}
      </div>
    );
  }
  return (
    <section className="booking-section" id="test-drive">
      <div>
        <div className="eyebrow">YOUR NEXT CHAPTER</div>
        <h2>
          DON’T JUST IMAGINE IT.
          <br />
          FEEL IT.
        </h2>
        <p>Get behind the wheel of extraordinary. Request your personal APEX driving experience.</p>
        <p className="mt-5">
          Original concept collection. Requests express interest and do not reserve a production
          vehicle or appointment.
        </p>
      </div>
      {success ? (
        <div className="booking-success" role="status">
          <Check className="text-primary size-8" />
          <h3>REQUEST RECEIVED.</h3>
          <p>
            Thank you, {values.name}. Your interest in{" "}
            {vehicles.find((v) => v.slug === values.vehicle)?.name} for {values.date} has been
            recorded. This is a request, not a confirmed appointment.
          </p>
          <Button
            variant="editorial"
            onClick={() => {
              setSuccess(false);
              setValues({ name: "", email: "", vehicle: selected, date: "" });
            }}
          >
            Make another request <ArrowUpRight />
          </Button>
        </div>
      ) : (
        <form className="booking-form" onSubmit={onSubmit} noValidate>
          {field("name", "Full name", "text", "Your name")}
          {field("email", "Email address", "email", "you@example.com")}
          <div className="field">
            <label htmlFor="booking-vehicle">Preferred vehicle</label>
            <select
              id="booking-vehicle"
              value={values.vehicle}
              onChange={(e) => setValues({ ...values, vehicle: e.target.value })}
              aria-invalid={Boolean(errors["vehicle"])}
              aria-describedby={errors["vehicle"] ? "error-vehicle" : undefined}
            >
              <option value="">Select a vehicle</option>
              {vehicles.map((v) => (
                <option key={v.slug} value={v.slug}>
                  {v.name}
                </option>
              ))}
            </select>
            {errors["vehicle"] && (
              <div id="error-vehicle" className="field-error">
                {errors["vehicle"]}
              </div>
            )}
          </div>
          {field("date", "Preferred date", "date", "")}
          <div className="form-wide">
            <Button
              variant="premium"
              type="submit"
              disabled={pending}
              className="w-full justify-between"
            >
              {pending ? "Submitting request" : "Request a test drive"}
              {pending ? <Loader2 className="animate-spin" /> : <ArrowUpRight />}
            </Button>
            {errors["form"] && (
              <p role="alert" className="field-error">
                {errors["form"]}
              </p>
            )}
          </div>
          <div className="form-wide form-note">
            Your details are used to handle your request. An appointment is only confirmed
            separately.
          </div>
        </form>
      )}
    </section>
  );
}
