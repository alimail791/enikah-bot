// ENikah → Raise CRM: brokers (product "enikah") and members (product "enikah-member").
// Members are sent with basic details only — name, WhatsApp, city, plan status and
// payment. Matrimony profile details stay in ENikah. Read-only.
import { all } from './db.js';
import { createCrmSync } from './crmSync.js';

async function collect() {
  const now = Date.now();
  const out = [];
  const brokers = await all(`
    select u.phone, u.name, u.city, u.status as verify, u.exp, u.last_in, u.created,
           (select coalesce(sum(p.amount), 0) from payments p where p.phone = u.phone and p.status = 'paid') as spent
      from users u where u.type = 'broker'`);
  for (const b of brokers) {
    const exp = b.exp ? new Date(b.exp).getTime() : 0;
    const spent = Number(b.spent) || 0;
    const status = exp && exp <= now ? 'expired' : exp ? (spent > 0 ? 'paid' : 'trial') : 'lead';
    out.push({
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
    });
  }
  // Members: basic details only. Nothing from the matrimony profile itself
  // (age, gender, sect, marital status, education, job, photo) leaves ENikah.
  const members = await all(`
    select u.phone, u.name, u.city, u.type, u.last_in, u.created,
           p.exp as p_exp, p.status as p_status,
           (select coalesce(sum(x.amount), 0) from payments x where x.phone = u.phone and x.status = 'paid') as spent
      from users u left join profiles p on p.id = u.pid
     where u.type is null or u.type = 'person'`);
  for (const m of members) {
    const exp = m.p_exp ? new Date(m.p_exp).getTime() : 0;
    const spent = Number(m.spent) || 0;
    let status = 'lead'; // signed up, no profile/plan yet
    if (m.type === 'person' && exp) status = exp <= now ? 'expired' : spent > 0 ? 'paid' : 'trial';
    out.push({
      phone: m.phone,
      name: m.name || null,
      city: m.city || null,
      role: 'member',
      product: 'enikah-member',
      status,
      plan: exp ? (spent > 0 ? 'member' : 'member-free') : null,
      amount_inr: spent || null,
      expires_at: m.p_exp,
      last_active_at: m.last_in || m.created,
      segment: m.type === 'person' ? (m.p_status === 'verified' ? 'verified' : 'not verified') : 'unfinished sign-up',
      external_id: `member-${String(m.phone).replace(/\D/g, '').slice(-10)}`,
    });
  }
  return out;
}

export const enikahCrm = createCrmSync({ name: 'enikah', collect });
