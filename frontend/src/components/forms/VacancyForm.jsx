import { useForm } from 'react-hook-form';

const VacancyForm = ({ initialValues = {}, onSubmit, submitting = false, submitLabel = 'Save Vacancy' }) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: {
      title: initialValues.title || '',
      department: initialValues.department || '',
      location: initialValues.location || 'Colombo / Hybrid',
      employmentType: initialValues.employmentType || 'Full-Time',
      salaryRange: initialValues.salaryRange || 'Competitive',
      experienceYears: initialValues.experienceYears ?? 2,
      description: initialValues.description || '',
      responsibilities: initialValues.responsibilities || '',
      requiredSkills: Array.isArray(initialValues.requiredSkills) ? initialValues.requiredSkills.join(', ') : '',
      preferredSkills: Array.isArray(initialValues.preferredSkills) ? initialValues.preferredSkills.join(', ') : ''
    }
  });

  const handleFormSubmit = (values) => {
    onSubmit({
      ...values,
      experienceYears: Number(values.experienceYears) || 0,
      requiredSkills: values.requiredSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      preferredSkills: values.preferredSkills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    });
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="card space-y-5 p-6">
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Job Title *</label>
          <input
            className="input-field"
            placeholder="e.g., Senior Full Stack Engineer"
            {...register('title', { required: 'Job title is required' })}
          />
          {errors.title && <p className="mt-1 text-xs text-[#E91D27]">{errors.title.message}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Department *</label>
          <input
            className="input-field"
            placeholder="e.g., Engineering"
            {...register('department', { required: 'Department is required' })}
          />
          {errors.department && <p className="mt-1 text-xs text-[#E91D27]">{errors.department.message}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Location</label>
          <input className="input-field" {...register('location')} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Employment Type</label>
          <select className="input-field" {...register('employmentType')}>
            <option value="Full-Time">Full-Time</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Salary Range</label>
          <input className="input-field" placeholder="e.g., $3,000 - $4,500 / month" {...register('salaryRange')} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Minimum Experience (Years)</label>
          <input type="number" min="0" className="input-field" {...register('experienceYears')} />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Role Overview</label>
        <textarea rows={2} className="input-field" placeholder="Short summary of the role..." {...register('description')} />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Key Responsibilities *</label>
        <textarea
          rows={4}
          className="input-field"
          placeholder="Outline core deliverables and responsibilities..."
          {...register('responsibilities', { required: 'Responsibilities are required' })}
        />
        {errors.responsibilities && <p className="mt-1 text-xs text-[#E91D27]">{errors.responsibilities.message}</p>}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Required Skills (comma-separated)</label>
          <input className="input-field" placeholder="React, Node.js, MongoDB" {...register('requiredSkills')} />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-[#171717]">Preferred Skills (comma-separated)</label>
          <input className="input-field" placeholder="TypeScript, Docker, AWS" {...register('preferredSkills')} />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
};

export default VacancyForm;
