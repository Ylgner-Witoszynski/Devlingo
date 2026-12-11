import supabase from "@/services/supabase";

export interface UserProfilePayload {
	id: string;
	name: string;
	email: string;
}

// Cria o perfil do usuário na tabela 'user_profiles'.
export async function createOrUpdateUserProfile(
	userId: string,
	name: string,
	email: string
): Promise<{ error?: string | null }> {
	try {

		const { data: existing, error: fetchError } = await supabase
			.from("user_profiles")
			.select('id')
            .eq('id', userId)
            .single();

        if (existing && !fetchError) { 
          return { error: null }; 
        }

        const { error: insertError } = await supabase
            .from("user_profiles")
            .insert({ id: userId, name, email, total_xp: 0 });

		if (insertError) {
			return { error: insertError.message };
		}

		return { error: null };
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		return { error: message };
	}
}

export default createOrUpdateUserProfile;