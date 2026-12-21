// PB01: Vacancy creation feature
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { vacancyAPI } from '../../services/api';
import { useToast } from '../../hooks/useToast';
import PageHeader from '../../components/common/PageHeader';
import VacancyForm from '../../components/forms/VacancyForm';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorAlert from '../../components/common/ErrorAlert';

const EditVacancyPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [vacancy, setVacancy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    vacancyAPI
      .getById(id)
      .then((res) => setVacancy(res.data?.data))
      .catch((err) => setError(err.response?.data?.message || 'Unable to load vacancy.'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleSubmit = async (payload) => {
    setSubmitting(true);
    setError('');
    try {
      await vacancyAPI.update(id, payload);
      showToast('Vacancy updated successfully!');
      navigate('/hr/vacancies');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update vacancy.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="max-w-4xl space-y-6">
      <PageHeader title="Edit Vacancy" subtitle={`Updating requisition: ${vacancy?.title || ''}`} />
      <ErrorAlert message={error} />
      {vacancy && <VacancyForm initialValues={vacancy} onSubmit={handleSubmit} submitting={submitting} submitLabel="Update Vacancy" />}
    </div>
  );
};

export default EditVacancyPage;
