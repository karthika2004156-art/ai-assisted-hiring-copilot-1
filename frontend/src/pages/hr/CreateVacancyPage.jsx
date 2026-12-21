// PB01: Vacancy creation feature
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { vacancyAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import VacancyForm from '../../components/forms/VacancyForm';
import ErrorAlert from '../../components/common/ErrorAlert';

const CreateVacancyPage = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setError('');
    try {
      await vacancyAPI.create(payload);
      showToast('Vacancy created and sent for Management / Hiring Manager approval.');
      navigate('/hr/vacancies');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create vacancy.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader title="Create New Vacancy" subtitle="Define role skills and responsibilities (FR01). New vacancies enter Pending Approval." />
      <ErrorAlert message={error} />
      <VacancyForm onSubmit={handleSubmit} submitting={submitting} submitLabel="Submit for Approval" />
    </div>
  );
};

export default CreateVacancyPage;
