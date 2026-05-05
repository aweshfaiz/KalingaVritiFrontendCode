// 'use server';

// import { createClient } from '@/lib/supabase/server';

// export async function addAdminToOrg(orgId: string, targetUserId: string) {
//   const supabase = await createClient();

//   const { data: { user } } = await supabase.auth.getUser();
//   if (!user) throw new Error('Not authenticated');

//   // Check current user is owner
//   const { data: membership } = await supabase
//     .from('memberships')
//     .select('role')
//     .eq('org_id', orgId)
//     .eq('user_id', user.id)
//     .single();

//   if (!membership || membership.role !== 'owner') {
//     throw new Error('Only owner can add admin');
//   }

//   if (targetUserId === user.id) {
//     throw new Error('You are already owner');
//   }

//   // Delete old membership if exists (clean reset)
//   await supabase
//     .from('memberships')
//     .delete()
//     .eq('org_id', orgId)
//     .eq('user_id', targetUserId);

//   // Insert pending membership
//   const { data: newMembership, error } = await supabase
//     .from('memberships')
//     .insert({
//       org_id: orgId,
//       user_id: targetUserId,
//       role: 'member', // 🔥 not admin yet
//       invited_by: user.id,
//       accepted_at: null,
//     })
//     .select()
//     .single();

//   if (error) {
//     console.error('[addAdminToOrg]', error);
//     throw new Error('Failed to add admin');
//   }

//   // Get actor id
//   const { data: actor } = await supabase
//     .from('actors')
//     .select('id')
//     .eq('user_id', targetUserId)
//     .single();

//   if (!actor) throw new Error('Actor not found');

//   // Insert notification
//   await supabase.from('notifications').insert({
//     target_actor_id: actor.id,
//     type: 'org_invite',
//     title: 'Admin Invitation',
//     body: 'You have been invited to become an Admin.',
//     data: {
//       org_id: orgId,
//       membership_id: newMembership.id,
//     },
//   });

//   return { success: true };
// }

// // export async function addAdminToOrg(orgId: string, targetUserId: string) {
// //   const supabase = await createClient();

// //   const { data: { user } } = await supabase.auth.getUser();
// //   if (!user) throw new Error('Not authenticated');

// //   // Check owner
// //   const { data: ownerMembership } = await supabase
// //     .from('memberships')
// //     .select('role')
// //     .eq('org_id', orgId)
// //     .eq('user_id', user.id)
// //     .single();

// //   if (!ownerMembership || ownerMembership.role !== 'owner') {
// //     throw new Error('Only owner can add admin');
// //   }

// //   // 🔥 DELETE old membership if exists (clean reset)
// //   await supabase
// //     .from('memberships')
// //     .delete()
// //     .eq('org_id', orgId)
// //     .eq('user_id', targetUserId);

// //   // Insert fresh pending membership
// //   const { data: newMembership, error } = await supabase
// //     .from('memberships')
// //     .insert({
// //       org_id: orgId,
// //       user_id: targetUserId,
// //       role: 'member', // not admin yet
// //       accepted_at: null,
// //       invited_by: user.id,
// //     })
// //     .select()
// //     .single();

// //   if (error) throw error;

// //   // Get actor
// //  const { data: actorId, error: actorError } = await (supabase as any)
// //   .rpc('get_or_create_user_actor', { p_user_id: targetUserId });

// // if (actorError || !actorId) {
// //   throw new Error('Failed to resolve actor');
// // }

// //   if (!actorId) throw new Error('Actor not found');

// //   // Insert notification
// //   await supabase.from('notifications').insert({
// //     target_actor_id: actorId,
// //     type: 'org_invite',
// //     title: 'Admin Invitation',
// //     body: 'You have been invited to become an Admin.',
// //     data: {
// //       membership_id: newMembership.id,
// //       org_id: orgId,
// //     },
// //     if (notifError) {
// //   console.error('Notification insert failed:', notifError);
// // }
// //   });
  

// //   return { success: true };
// // }

// // export async function acceptOrgInvite(membershipId: string) {
// //   const supabase = await createClient();

// //   const { data: { user } } = await supabase.auth.getUser();
// //   if (!user) throw new Error('Not authenticated');

// //   const { error } = await supabase
// //     .from('memberships')
// //     .update({
// //       accepted_at: new Date().toISOString(),
// //     })
// //     .eq('id', membershipId)
// //     .eq('user_id', user.id)
// //     .is('accepted_at', null);

// //   if (error) throw error;

// //   return { success: true };
// // }
// export async function acceptOrgInvite(membershipId: string) {
//   const supabase = await createClient();

//   const { data: { user } } = await supabase.auth.getUser();
//   if (!user) throw new Error('Not authenticated');

//   const { error } = await supabase
//     .from('memberships')
//     .update({
//       role: 'admin', // 🔥 promote here
//       accepted_at: new Date().toISOString(),
//     })
//     .eq('id', membershipId)
//     .eq('user_id', user.id);

//   if (error) throw error;

//   return { success: true };
// }

// // export async function removeAdminFromOrg(orgId: string, targetUserId: string) {
// //   const supabase = await createClient();

// //   const { data: { user } } = await supabase.auth.getUser();
// //   if (!user) throw new Error('Not authenticated');

// //   // 1️⃣ Check current user is owner
// //   const { data: membership } = await supabase
// //     .from('memberships')
// //     .select('role')
// //     .eq('org_id', orgId)
// //     .eq('user_id', user.id)
// //     .maybeSingle();

// //   if (!membership || membership.role !== 'owner') {
// //     throw new Error('Only owner can remove admin');
// //   }

// //   // 2️⃣ Prevent removing yourself
// //   if (targetUserId === user.id) {
// //     throw new Error('Owner cannot remove themselves');
// //   }

// //   // 3️⃣ Delete membership
// //   const { error } = await supabase
// //     .from('memberships')
// //     .delete()
// //     .eq('org_id', orgId)
// //     .eq('user_id', targetUserId)
// //     .eq('role', 'admin');

// //   if (error) {
// //     console.error('[removeAdminFromOrg]', error);
// //     throw new Error('Failed to remove admin');
// //   }

// //   return { success: true };
// // }
// export async function removeAdminFromOrg(orgId: string, targetUserId: string) {
//   const supabase = await createClient();

//   const { data: { user } } = await supabase.auth.getUser();
//   if (!user) throw new Error('Not authenticated');

//   // Check current user is accepted owner
//   const { data: ownerMembership } = await supabase
//     .from('memberships')
//     .select('role')
//     .eq('org_id', orgId)
//     .eq('user_id', user.id)
//     .not('accepted_at', 'is', null)
//     .single();

//   if (!ownerMembership || ownerMembership.role !== 'owner') {
//     throw new Error('Only owner can remove admin');
//   }

//   if (targetUserId === user.id) {
//     throw new Error('Owner cannot remove themselves');
//   }

//   const { error } = await supabase
//     .from('memberships')
//     .delete()
//     .eq('org_id', orgId)
//     .eq('user_id', targetUserId);

//   if (error) {
//     console.error('[removeAdminFromOrg]', error);
//     throw new Error('Failed to remove admin');
//   }

//   return { success: true };
// }



'use server';

import { createClient } from '@/lib/supabase/server';

/* =========================================================
   ADD ADMIN (INVITE FLOW SAFE)
========================================================= */

export async function addAdminToOrg(orgId: string, targetUserId: string) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  // Check current user is accepted owner
  const { data: ownerMembership } = await supabase
    .from('memberships')
    .select('role, accepted_at')
    .eq('org_id', orgId)
    .eq('user_id', user.id)
    .not('accepted_at', 'is', null)
    .single();

  if (!ownerMembership || ownerMembership.role !== 'owner') {
    throw new Error('Only owner can add admin');
  }

  if (targetUserId === user.id) {
    throw new Error('You are already owner');
  }

  // Check if already member
  const { data: existing } = await supabase
    .from('memberships')
    .select('id')
    .eq('org_id', orgId)
    .eq('user_id', targetUserId)
    .maybeSingle();

  if (existing) {
    throw new Error('User already member');
  }

  // Insert pending membership
  const { data: newMembership, error } = await supabase
    .from('memberships')
    .insert({
      org_id: orgId,
      user_id: targetUserId,
      role: 'member', // not admin yet
      invited_by: user.id,
      accepted_at: null,
    })
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error('Failed to add admin');
  }

  // Get actor
// Get the USER actor of the target user
const { data: actorRow, error: actorError } = await supabase
  .from('actors')
  .select('id')
  .eq('user_id', targetUserId)
  .eq('type', 'user')   // VERY IMPORTANT
  .single();

if (actorError || !actorRow) {
  console.error(actorError);
  throw new Error('User actor not found');
}

const actorId = actorRow.id;

  // Create notification
  await supabase.from('notifications').insert({
  target_actor_id: actorId,
  type: 'org_invite',
  title: 'Admin Invitation',
  body: 'You have been invited to become an Admin.',
  data: {
    org_id: orgId,
    membership_id: newMembership.id,
  },
});
console.log("Invite Notification Actor:", actorId);
  return { success: true };
}

/* =========================================================
   ACCEPT INVITE (PROMOTE TO ADMIN)
========================================================= */

export async function acceptOrgInvite(membershipId: string) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  const { error } = await supabase
    .from('memberships')
    .update({
      role: 'admin',
      accepted_at: new Date().toISOString(),
    })
    .eq('id', membershipId)
    .eq('user_id', user.id)
    .is('accepted_at', null);

  if (error) throw error;

  return { success: true };
}

/* =========================================================
   REMOVE ADMIN
========================================================= */

export async function removeAdminFromOrg(orgId: string, targetUserId: string) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('Not authenticated');

  // Check current user is accepted owner
  const { data: ownerMembership } = await supabase
    .from('memberships')
    .select('role')
    .eq('org_id', orgId)
    .eq('user_id', user.id)
    .not('accepted_at', 'is', null)
    .single();

  if (!ownerMembership || ownerMembership.role !== 'owner') {
    throw new Error('Only owner can remove members');
  }

  // Prevent removing owner
  const { data: targetMembership } = await supabase
    .from('memberships')
    .select('role')
    .eq('org_id', orgId)
    .eq('user_id', targetUserId)
    .single();

  if (targetMembership?.role === 'owner') {
    throw new Error('Owner cannot be removed');
  }

  const { error } = await supabase
    .from('memberships')
    .delete()
    .eq('org_id', orgId)
    .eq('user_id', targetUserId);

  if (error) throw error;

  return { success: true };
}