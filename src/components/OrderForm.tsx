import { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  Camera,
  Check,
  Dumbbell,
  MessageCircle,
  Pencil,
  Stethoscope,
  Store,
  UtensilsCrossed,
} from 'lucide-react';
import {
  SITE_CONFIG,
  buildWhatsAppUrl,
  type BusinessCategoryId,
  type PackagePlan,
} from '../data/siteConfig';
import { ScrollReveal } from './ScrollReveal';

interface OrderFormProps {
  selectedPlan: PackagePlan['id'] | '';
  onPlanChange: (planId: PackagePlan['id']) => void;
}

interface OrderFormState {
  // Common fields
  businessName: string;
  ownerName: string;
  mobileNumber: string;
  location: string;
  specialRequest: string;
  // Clinic
  clinicType: string;
  doctorNameAndQualification: string;
  clinicTimings: string;
  mainTreatments: string;
  // Photographer
  shootTypes: string[];
  startingPrice: string;
  yearsOfWork: string;
  // Restaurant / Café
  foodType: string;
  topDishes: string;
  restaurantTimings: string;
  restaurantHomeDelivery: string;
  // Gym
  facilities: string[];
  monthlyFee: string;
  gymTimings: string;
  trainerName: string;
  // Shop
  whatYouSell: string;
  topProducts: string;
  shopTimings: string;
  shopHomeDelivery: string;
  // General / Other
  businessType: string;
  mainServices: string;
  generalTimings: string;
}

const INITIAL_STATE: OrderFormState = {
  businessName: '',
  ownerName: '',
  mobileNumber: '',
  location: '',
  specialRequest: '',
  clinicType: '',
  doctorNameAndQualification: '',
  clinicTimings: '',
  mainTreatments: '',
  shootTypes: [],
  startingPrice: '',
  yearsOfWork: '',
  foodType: '',
  topDishes: '',
  restaurantTimings: '',
  restaurantHomeDelivery: '',
  facilities: [],
  monthlyFee: '',
  gymTimings: '',
  trainerName: '',
  whatYouSell: '',
  topProducts: '',
  shopTimings: '',
  shopHomeDelivery: '',
  businessType: '',
  mainServices: '',
  generalTimings: '',
};

type FormErrors = Partial<Record<string, string>>;

const CATEGORY_ICONS: Record<BusinessCategoryId, typeof Stethoscope> = {
  clinic: Stethoscope,
  photographer: Camera,
  restaurant: UtensilsCrossed,
  gym: Dumbbell,
  shop: Store,
  general: Briefcase,
};

const INPUT_CLASS =
  'min-h-[48px] w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-[15px] text-[#0B1B3F] placeholder:text-[#94A3B8] transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none';

const TEXTAREA_CLASS =
  'w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-[15px] text-[#0B1B3F] placeholder:text-[#94A3B8] transition-colors focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/20 focus:outline-none';

const LABEL_CLASS = 'mb-1.5 block text-sm font-semibold text-[#0B1B3F]';

export function OrderForm({ selectedPlan, onPlanChange }: OrderFormProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [category, setCategory] = useState<BusinessCategoryId | ''>('');
  const [form, setForm] = useState<OrderFormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<FormErrors>({});
  const cardTopRef = useRef<HTMLDivElement>(null);

  const { categories, clinicTypes, shootTypes, foodTypes, yesNoOptions, gymFacilities } =
    SITE_CONFIG.orderForm;

  const activeCategoryObj = categories.find((c) => c.id === category);
  const activePlanObj = SITE_CONFIG.packages.find((p) => p.id === selectedPlan);

  const scrollToFormTop = () => {
    cardTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateField = <K extends keyof OrderFormState>(field: K, value: OrderFormState[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const toggleArrayValue = (field: 'shootTypes' | 'facilities', value: string) => {
    setForm((prev) => {
      const exists = prev[field].includes(value);
      return {
        ...prev,
        [field]: exists ? prev[field].filter((item) => item !== value) : [...prev[field], value],
      };
    });
  };

  const handleCategoryPick = (catId: BusinessCategoryId) => {
    setCategory(catId);
    setErrors({});
    setStep(2);
    window.setTimeout(scrollToFormTop, 40);
  };

  const handleSelectPlan = (planId: PackagePlan['id']) => {
    onPlanChange(planId);
    if (errors.plan) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next.plan;
        return next;
      });
    }
  };

  const validateStep2 = (): boolean => {
    const nextErrors: FormErrors = {};

    if (!form.businessName.trim()) {
      nextErrors.businessName = 'Please enter your business name.';
    }

    const digits = form.mobileNumber.replace(/\D/g, '');
    if (!digits) {
      nextErrors.mobileNumber = 'Please enter your 10-digit mobile number.';
    } else if (digits.length !== 10) {
      nextErrors.mobileNumber = 'Mobile number must be exactly 10 digits.';
    }

    if (!form.location.trim()) {
      nextErrors.location = 'Please enter your business location.';
    }

    if (!selectedPlan) {
      nextErrors.plan = 'Please choose Basic or Standard.';
    }

    if (category === 'clinic' && !form.clinicType.trim()) {
      nextErrors.clinicType = 'Please select your clinic type.';
    }
    if (category === 'shop' && !form.whatYouSell.trim()) {
      nextErrors.whatYouSell = 'Please tell us what you sell.';
    }
    if (category === 'general' && !form.businessType.trim()) {
      nextErrors.businessType = 'Please enter your type of business.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleReviewClick = () => {
    if (validateStep2()) {
      setStep(3);
      window.setTimeout(scrollToFormTop, 40);
    } else {
      window.setTimeout(scrollToFormTop, 40);
    }
  };

  // Build clean list of filled review rows & WhatsApp message lines
  const getSummaryEntries = (): { label: string; value: string }[] => {
    const entries: { label: string; value: string }[] = [];
    const pushIfFilled = (label: string, value: string) => {
      const cleaned = value.trim();
      if (cleaned) entries.push({ label, value: cleaned });
    };

    if (activeCategoryObj) {
      entries.push({ label: 'Category', value: activeCategoryObj.label });
    }
    if (activePlanObj) {
      entries.push({
        label: 'Plan',
        value: `${activePlanObj.name} (${activePlanObj.priceDisplay})`,
      });
    }

    pushIfFilled('Business name', form.businessName);
    pushIfFilled('Owner name', form.ownerName);
    pushIfFilled('Mobile number', form.mobileNumber.replace(/\D/g, ''));
    pushIfFilled('Location', form.location);

    if (category === 'clinic') {
      pushIfFilled('Clinic type', form.clinicType);
      pushIfFilled("Doctor's name & qualification", form.doctorNameAndQualification);
      pushIfFilled('Timings', form.clinicTimings);
      pushIfFilled('Main treatments', form.mainTreatments);
    } else if (category === 'photographer') {
      if (form.shootTypes.length > 0) {
        entries.push({ label: 'Shoot types', value: form.shootTypes.join(', ') });
      }
      pushIfFilled('Starting price', form.startingPrice);
      pushIfFilled('Years of work', form.yearsOfWork);
    } else if (category === 'restaurant') {
      pushIfFilled('Food type', form.foodType);
      pushIfFilled('Top dishes', form.topDishes);
      pushIfFilled('Timings', form.restaurantTimings);
      pushIfFilled('Home delivery', form.restaurantHomeDelivery);
    } else if (category === 'gym') {
      if (form.facilities.length > 0) {
        entries.push({ label: 'Facilities', value: form.facilities.join(', ') });
      }
      pushIfFilled('Monthly fee', form.monthlyFee);
      pushIfFilled('Timings', form.gymTimings);
      pushIfFilled('Trainer name', form.trainerName);
    } else if (category === 'shop') {
      pushIfFilled('What you sell', form.whatYouSell);
      pushIfFilled('Top products', form.topProducts);
      pushIfFilled('Timings', form.shopTimings);
      pushIfFilled('Home delivery', form.shopHomeDelivery);
    } else if (category === 'general') {
      pushIfFilled('Type of business', form.businessType);
      pushIfFilled('Main services', form.mainServices);
      pushIfFilled('Timings', form.generalTimings);
    }

    pushIfFilled('Additional information', form.specialRequest);

    return entries;
  };

  const summaryEntries = step === 3 ? getSummaryEntries() : [];
  const whatsappMessage = [
    'NEW WEBSITE ORDER',
    ...summaryEntries.map((entry) => `${entry.label}: ${entry.value}`),
    'Photos and video: sending in this chat.',
  ].join('\n');
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const progressPercent = step === 1 ? 33 : step === 2 ? 66 : 100;
  const stepTitle =
    step === 1
      ? 'Choose your business category'
      : step === 2
        ? 'Share your business details'
        : 'Review and send on WhatsApp';

  return (
    <section id="start" className="bg-white py-14 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <h2 className="font-display text-[1.75rem] leading-tight font-bold tracking-tight text-[#0B1B3F] sm:text-[2.25rem]">
              Start Your Website
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#475569]">
              Fill in a few short details and send your order directly on WhatsApp.
            </p>
          </div>
        </ScrollReveal>

        <div
          ref={cardTopRef}
          className="card-shadow mt-8 scroll-mt-20 rounded-2xl border border-[#DCE6F7] bg-white p-5 sm:p-8"
        >
          {/* Progress header */}
          <div className="mb-7">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-display font-bold text-[#1D4ED8] tabular-nums">
                Step {step} of 3
              </span>
              <span className="font-medium text-[#475569]">{stepTitle}</span>
            </div>
            <div
              className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#EFF5FF]"
              role="progressbar"
              aria-valuenow={step}
              aria-valuemin={1}
              aria-valuemax={3}
              aria-label={`Step ${step} of 3`}
            >
              <div
                className="h-full rounded-full bg-[#1D4ED8] transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* STEP 1: Category buttons */}
          {step === 1 && (
            <div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {categories.map((cat) => {
                  const Icon = CATEGORY_ICONS[cat.id];
                  const isSelected = category === cat.id;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryPick(cat.id)}
                      className={`group flex min-h-[84px] items-start gap-3.5 rounded-2xl border p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] active:scale-[0.98] cursor-pointer ${
                        isSelected
                          ? 'border-[#1D4ED8] bg-[#EFF5FF]'
                          : 'border-[#DCE6F7] bg-white hover:border-[#93C5FD] hover:bg-[#F8FAFF]'
                      }`}
                    >
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isSelected
                            ? 'bg-[#1D4ED8] text-white'
                            : 'bg-[#EFF5FF] text-[#1D4ED8] group-hover:bg-[#1D4ED8] group-hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-display text-base font-bold text-[#0B1B3F]">
                          {cat.label}
                        </span>
                        <span className="mt-0.5 block text-xs leading-snug text-[#475569]">
                          {cat.shortNote}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {category && (
                <div className="mt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setStep(2);
                      window.setTimeout(scrollToFormTop, 40);
                    }}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Common + Category-specific questions */}
          {step === 2 && activeCategoryObj && (
            <div className="space-y-7">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EFF5FF] px-4 py-3">
                <div className="text-sm text-[#0B1B3F]">
                  Category: <span className="font-display font-bold">{activeCategoryObj.label}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setErrors({});
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Change</span>
                </button>
              </div>

              {/* Common fields */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="field-business-name" className={LABEL_CLASS}>
                    Business name <span className="text-[#1D4ED8]">*</span>
                  </label>
                  <input
                    id="field-business-name"
                    type="text"
                    value={form.businessName}
                    onChange={(e) => updateField('businessName', e.target.value)}
                    placeholder="e.g. Somi Dental Clinic"
                    className={INPUT_CLASS}
                  />
                  {errors.businessName && (
                    <p className="mt-1.5 text-sm font-medium text-[#B91C1C]" role="alert">
                      {errors.businessName}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="field-owner-name" className={LABEL_CLASS}>
                    Owner name
                  </label>
                  <input
                    id="field-owner-name"
                    type="text"
                    value={form.ownerName}
                    onChange={(e) => updateField('ownerName', e.target.value)}
                    placeholder="Optional"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="field-mobile" className={LABEL_CLASS}>
                    Mobile number <span className="text-[#1D4ED8]">*</span>
                  </label>
                  <input
                    id="field-mobile"
                    type="tel"
                    inputMode="numeric"
                    value={form.mobileNumber}
                    onChange={(e) => updateField('mobileNumber', e.target.value)}
                    placeholder="10-digit number"
                    maxLength={14}
                    className={INPUT_CLASS}
                  />
                  {errors.mobileNumber && (
                    <p className="mt-1.5 text-sm font-medium text-[#B91C1C]" role="alert">
                      {errors.mobileNumber}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="field-location" className={LABEL_CLASS}>
                    Location <span className="text-[#1D4ED8]">*</span>
                  </label>
                  <input
                    id="field-location"
                    type="text"
                    value={form.location}
                    onChange={(e) => updateField('location', e.target.value)}
                    placeholder="Area, city"
                    className={INPUT_CLASS}
                  />
                  {errors.location && (
                    <p className="mt-1.5 text-sm font-medium text-[#B91C1C]" role="alert">
                      {errors.location}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <span className={LABEL_CLASS}>
                    Plan <span className="text-[#1D4ED8]">*</span>
                  </span>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SITE_CONFIG.packages.map((plan) => {
                      const isPicked = selectedPlan === plan.id;
                      return (
                        <button
                          key={plan.id}
                          type="button"
                          aria-pressed={isPicked}
                          onClick={() => handleSelectPlan(plan.id)}
                          className={`flex min-h-[64px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer ${
                            isPicked
                              ? 'border-[#1D4ED8] bg-[#EFF5FF]'
                              : 'border-[#CBD5E1] bg-white hover:border-[#93C5FD]'
                          }`}
                        >
                          <div>
                            <span className="block font-display text-base font-bold text-[#0B1B3F]">
                              {plan.name}
                            </span>
                            <span className="block text-xs text-[#475569]">{plan.shortLabel}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="font-display text-base font-bold tabular-nums text-[#1D4ED8]">
                              {plan.priceDisplay}
                            </span>
                            <span
                              className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                                isPicked
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                  : 'border-[#CBD5E1] bg-white'
                              }`}
                              aria-hidden="true"
                            >
                              {isPicked && <Check className="h-3 w-3" strokeWidth={3} />}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  {errors.plan && (
                    <p className="mt-1.5 text-sm font-medium text-[#B91C1C]" role="alert">
                      {errors.plan}
                    </p>
                  )}
                </div>
              </div>

              {/* Category-specific fields */}
              <div className="border-t border-[#E6EEF9] pt-6">
                <h3 className="font-display text-lg font-bold text-[#0B1B3F]">
                  {activeCategoryObj.label} Details
                </h3>

                {/* CLINIC */}
                {category === 'clinic' && (
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <span className={LABEL_CLASS}>
                        Clinic type <span className="text-[#1D4ED8]">*</span>
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {clinicTypes.map((type) => {
                          const active = form.clinicType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              aria-pressed={active}
                              onClick={() => updateField('clinicType', type)}
                              className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#0B1B3F] hover:border-[#1D4ED8] hover:bg-[#EFF5FF]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                      {errors.clinicType && (
                        <p className="mt-1.5 text-sm font-medium text-[#B91C1C]" role="alert">
                          {errors.clinicType}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="field-doctor" className={LABEL_CLASS}>
                        Doctor&apos;s name and qualification
                      </label>
                      <input
                        id="field-doctor"
                        type="text"
                        value={form.doctorNameAndQualification}
                        onChange={(e) => updateField('doctorNameAndQualification', e.target.value)}
                        placeholder="e.g. Dr. Name, BDS / MBBS"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="field-clinic-timings" className={LABEL_CLASS}>
                        Timings
                      </label>
                      <input
                        id="field-clinic-timings"
                        type="text"
                        value={form.clinicTimings}
                        onChange={(e) => updateField('clinicTimings', e.target.value)}
                        placeholder="e.g. 10 AM – 8 PM"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="field-treatments" className={LABEL_CLASS}>
                        Main treatments
                      </label>
                      <input
                        id="field-treatments"
                        type="text"
                        value={form.mainTreatments}
                        onChange={(e) => updateField('mainTreatments', e.target.value)}
                        placeholder="e.g. Cleaning, Braces, Implants"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                {/* PHOTOGRAPHER */}
                {category === 'photographer' && (
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <span className={LABEL_CLASS}>Shoot types (select any)</span>
                      <div className="flex flex-wrap gap-2">
                        {shootTypes.map((type) => {
                          const active = form.shootTypes.includes(type);
                          return (
                            <button
                              key={type}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleArrayValue('shootTypes', type)}
                              className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#0B1B3F] hover:border-[#1D4ED8] hover:bg-[#EFF5FF]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="field-starting-price" className={LABEL_CLASS}>
                        Starting price
                      </label>
                      <input
                        id="field-starting-price"
                        type="text"
                        value={form.startingPrice}
                        onChange={(e) => updateField('startingPrice', e.target.value)}
                        placeholder="e.g. ₹15,000"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="field-years-work" className={LABEL_CLASS}>
                        Years of work
                      </label>
                      <input
                        id="field-years-work"
                        type="text"
                        value={form.yearsOfWork}
                        onChange={(e) => updateField('yearsOfWork', e.target.value)}
                        placeholder="e.g. 5 years"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                {/* RESTAURANT / CAFÉ */}
                {category === 'restaurant' && (
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <span className={LABEL_CLASS}>Food type</span>
                      <div className="flex flex-wrap gap-2">
                        {foodTypes.map((type) => {
                          const active = form.foodType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              aria-pressed={active}
                              onClick={() => updateField('foodType', type)}
                              className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#0B1B3F] hover:border-[#1D4ED8] hover:bg-[#EFF5FF]'
                              }`}
                            >
                              {type}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <span className={LABEL_CLASS}>Home delivery</span>
                      <div className="flex flex-wrap gap-2">
                        {yesNoOptions.map((option) => {
                          const active = form.restaurantHomeDelivery === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={active}
                              onClick={() => updateField('restaurantHomeDelivery', option)}
                              className={`min-h-[44px] min-w-[76px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#0B1B3F] hover:border-[#1D4ED8] hover:bg-[#EFF5FF]'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="field-top-dishes" className={LABEL_CLASS}>
                        Top dishes
                      </label>
                      <input
                        id="field-top-dishes"
                        type="text"
                        value={form.topDishes}
                        onChange={(e) => updateField('topDishes', e.target.value)}
                        placeholder="e.g. Masala Chai, Momos, Pasta"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="field-rest-timings" className={LABEL_CLASS}>
                        Timings
                      </label>
                      <input
                        id="field-rest-timings"
                        type="text"
                        value={form.restaurantTimings}
                        onChange={(e) => updateField('restaurantTimings', e.target.value)}
                        placeholder="e.g. 9 AM – 11 PM"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                {/* GYM */}
                {category === 'gym' && (
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <span className={LABEL_CLASS}>Facilities (select any)</span>
                      <div className="flex flex-wrap gap-2">
                        {gymFacilities.map((facility) => {
                          const active = form.facilities.includes(facility);
                          return (
                            <button
                              key={facility}
                              type="button"
                              aria-pressed={active}
                              onClick={() => toggleArrayValue('facilities', facility)}
                              className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#0B1B3F] hover:border-[#1D4ED8] hover:bg-[#EFF5FF]'
                              }`}
                            >
                              {facility}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="field-monthly-fee" className={LABEL_CLASS}>
                        Monthly fee
                      </label>
                      <input
                        id="field-monthly-fee"
                        type="text"
                        value={form.monthlyFee}
                        onChange={(e) => updateField('monthlyFee', e.target.value)}
                        placeholder="e.g. ₹1,200"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="field-gym-timings" className={LABEL_CLASS}>
                        Timings
                      </label>
                      <input
                        id="field-gym-timings"
                        type="text"
                        value={form.gymTimings}
                        onChange={(e) => updateField('gymTimings', e.target.value)}
                        placeholder="e.g. 6 AM – 10 PM"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="field-trainer" className={LABEL_CLASS}>
                        Trainer name
                      </label>
                      <input
                        id="field-trainer"
                        type="text"
                        value={form.trainerName}
                        onChange={(e) => updateField('trainerName', e.target.value)}
                        placeholder="Optional"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                {/* SHOP */}
                {category === 'shop' && (
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="field-what-you-sell" className={LABEL_CLASS}>
                        What you sell <span className="text-[#1D4ED8]">*</span>
                      </label>
                      <input
                        id="field-what-you-sell"
                        type="text"
                        value={form.whatYouSell}
                        onChange={(e) => updateField('whatYouSell', e.target.value)}
                        placeholder="e.g. Clothes, Footwear, Electronics"
                        className={INPUT_CLASS}
                      />
                      {errors.whatYouSell && (
                        <p className="mt-1.5 text-sm font-medium text-[#B91C1C]" role="alert">
                          {errors.whatYouSell}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="field-top-products" className={LABEL_CLASS}>
                        Top products
                      </label>
                      <input
                        id="field-top-products"
                        type="text"
                        value={form.topProducts}
                        onChange={(e) => updateField('topProducts', e.target.value)}
                        placeholder="e.g. Sarees, Kurtis, Lehengas"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="field-shop-timings" className={LABEL_CLASS}>
                        Timings
                      </label>
                      <input
                        id="field-shop-timings"
                        type="text"
                        value={form.shopTimings}
                        onChange={(e) => updateField('shopTimings', e.target.value)}
                        placeholder="e.g. 10 AM – 9 PM"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <span className={LABEL_CLASS}>Home delivery</span>
                      <div className="flex flex-wrap gap-2">
                        {yesNoOptions.map((option) => {
                          const active = form.shopHomeDelivery === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={active}
                              onClick={() => updateField('shopHomeDelivery', option)}
                              className={`min-h-[44px] min-w-[76px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                                  : 'border-[#CBD5E1] bg-white text-[#0B1B3F] hover:border-[#1D4ED8] hover:bg-[#EFF5FF]'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* GENERAL / OTHER */}
                {category === 'general' && (
                  <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="field-business-type" className={LABEL_CLASS}>
                        Type of business <span className="text-[#1D4ED8]">*</span>
                      </label>
                      <input
                        id="field-business-type"
                        type="text"
                        value={form.businessType}
                        onChange={(e) => updateField('businessType', e.target.value)}
                        placeholder="e.g. Salon, Coaching Center, Real Estate"
                        className={INPUT_CLASS}
                      />
                      {errors.businessType && (
                        <p className="mt-1.5 text-sm font-medium text-[#B91C1C]" role="alert">
                          {errors.businessType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="field-main-services" className={LABEL_CLASS}>
                        Main services
                      </label>
                      <input
                        id="field-main-services"
                        type="text"
                        value={form.mainServices}
                        onChange={(e) => updateField('mainServices', e.target.value)}
                        placeholder="Short list of services"
                        className={INPUT_CLASS}
                      />
                    </div>

                    <div>
                      <label htmlFor="field-general-timings" className={LABEL_CLASS}>
                        Timings
                      </label>
                      <input
                        id="field-general-timings"
                        type="text"
                        value={form.generalTimings}
                        onChange={(e) => updateField('generalTimings', e.target.value)}
                        placeholder="e.g. 10 AM – 7 PM"
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>
                )}

                {/* Optional Additional information for every category */}
                <div className="mt-5">
                  <label htmlFor="field-additional-information" className={LABEL_CLASS}>
                    Additional information
                  </label>
                  <textarea
                    id="field-additional-information"
                    rows={3}
                    value={form.specialRequest}
                    onChange={(e) => updateField('specialRequest', e.target.value)}
                    placeholder="Optional notes, color choice, or anything else we should know"
                    className={TEXTAREA_CLASS}
                  />
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#E6EEF9] pt-6 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setStep(1);
                    setErrors({});
                    window.setTimeout(scrollToFormTop, 40);
                  }}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 text-[15px] font-semibold text-[#0B1B3F] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleReviewClick}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#1D4ED8] px-6 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] active:scale-[0.98] cursor-pointer"
                >
                  <span>Review Order</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Review & Send on WhatsApp */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="overflow-hidden rounded-2xl border border-[#DCE6F7] bg-[#F8FAFF]">
                <div className="flex items-center justify-between border-b border-[#DCE6F7] px-5 py-3.5">
                  <h3 className="font-display text-base font-bold text-[#0B1B3F]">
                    Order Summary
                  </h3>
                  <button
                    type="button"
                    onClick={() => {
                      setStep(2);
                      window.setTimeout(scrollToFormTop, 40);
                    }}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[#1D4ED8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                </div>

                <dl className="divide-y divide-[#E6EEF9]">
                  {summaryEntries.map((entry) => (
                    <div
                      key={entry.label}
                      className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                    >
                      <dt className="shrink-0 text-sm font-medium text-[#64748B]">{entry.label}</dt>
                      <dd className="text-sm font-semibold break-words text-[#0B1B3F] sm:text-right">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#15803D] px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-colors duration-150 hover:bg-[#166534] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D] active:scale-[0.98]"
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  <span>Send Order on WhatsApp</span>
                </a>

                <p className="text-center text-sm leading-relaxed text-[#334155]">
                  {SITE_CONFIG.orderForm.whatsappSendHint}
                </p>
              </div>

              <div className="flex justify-start border-t border-[#E6EEF9] pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setStep(2);
                    window.setTimeout(scrollToFormTop, 40);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-semibold text-[#0B1B3F] transition-colors hover:bg-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Edit</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
