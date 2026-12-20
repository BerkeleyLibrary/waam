import { get } from '../api/Api';

export default async function asyncValidate(email) {
    if (!email) return;
    const { status } = await get('/api/user-exists', { email });
    if (status) return 'email.already.exists';
}
