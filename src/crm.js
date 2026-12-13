// ENikah → Raise CRM: marriage brokers only (product "enikah", role broker) — they
// are business customers. Individual members' matrimony profiles are personal and
// sensitive, so they are deliberately NOT sent to the shared CRM. Read-only.
import { all } from './db.js';
import { createCrmSync } from './crmSync.js';

async function collect() {
  const now = Date.now();
  const rows = await all(`
    select u.phone, u.name, u.city, u.status as verify, u.exp, u.last_in, u.created,
           (select coalesce(sum(p.amount), 0) from payments p where p.phone = u.phone and p.status = 'paid') as spent
      from users u where u.type = 'broker'`);
  return rows.map((b) => {
    const exp = b.exp ? new Date(b.exp).getTime() : 0;
    const spent = Number(b.spent) || 0;
    const status = exp && exp <= now ? 'expired' : exp ? (spent > 0 ? 'paid' : 'trial') : 'lead';
    return {
      phone: b.phone,
      name: b.name || null,
      city: b.city || null,
      role: 'broker',
      product: 'enikah',
      status,
      plan: exp ? (spent > 0 ? 'broker' : 'broker-free') : null,
      amount_inr: spent || null,
      expires_at: b.exp,
      last_active_at: b.last_in || b.created,
      segment: b.verify || null,
      external_id: `broker-${String(b.phone).replace(/\D/g, '').slice(-10)}`,
    };
  });
}

export const enikahCrm = createCrmSync({ name: 'enikah', collect });
