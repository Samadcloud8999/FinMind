export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('ru-RU').format(amount) + ' сом';
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('ru-KG', {
    day: 'numeric',
    month: 'long'
  });
};