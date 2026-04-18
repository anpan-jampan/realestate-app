import { supabase } from './supabase'

// 自分が登録した物件を新着順で取得（RLSにより他人の物件は返らない）
export const getProperties = async () => {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .order('created_at', { ascending: false })
  return { data, error }
}

// 物件を新規登録（user_id はサーバー側 RLS で照合される）
export const createProperty = async ({ name, rent, area, layout }) => {
  const { data: { user } } = await supabase.auth.getUser()
  const { data, error } = await supabase
    .from('properties')
    .insert({ name, rent: Number(rent), area, layout, user_id: user.id })
    .select()
    .single()
  return { data, error }
}

// 物件情報を更新（RLSにより自分の物件のみ更新可）
export const updateProperty = async (id, { name, rent, area, layout }) => {
  const { data, error } = await supabase
    .from('properties')
    .update({ name, rent: Number(rent), area, layout })
    .eq('id', id)
    .select()
    .single()
  return { data, error }
}

// 物件を削除（RLSにより自分の物件のみ削除可）
export const deleteProperty = async (id) => {
  const { error } = await supabase
    .from('properties')
    .delete()
    .eq('id', id)
  return { error }
}
