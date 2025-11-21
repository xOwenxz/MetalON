export const formatCurrency = value =>
  `R$ ${(value ?? 0).toFixed(2).replace('.', ',')}`;

export const formatPhone = value =>
  value.replace(/\D/g, '').replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');

