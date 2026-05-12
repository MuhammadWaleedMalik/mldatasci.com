export { default } from 'next-auth/middleware';

export const config = {
  matcher: ['/admin/:path*', '/join-churches', '/donate', '/pledges', '/manage-events'],
};
