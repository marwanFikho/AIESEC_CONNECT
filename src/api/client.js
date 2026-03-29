const request = async (path) => {
  const res = await fetch(path);
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.json();
};

export const api = {
  health: () => request('/api/health'),
  opportunities: {
    list: () => request('/api/opportunities'),
  },
  contacts: {
    list: () => request('/api/contact-persons'),
  },
  rewards: {
    list: () => request('/api/rewards'),
  },
  irPartners: {
    list: () => request('/api/ir-partners'),
  },
  pointTransactions: {
    list: (irPartnerId) =>
      irPartnerId
        ? request(`/api/point-transactions?ir_partner_id=${encodeURIComponent(irPartnerId)}`)
        : request('/api/point-transactions'),
  },
};
