import { graphql } from '@/gql';

export const MeDocument = graphql(`
  query Me {
    me {
      id
      displayName
      pictureUrl
      isAdmin
      renewedToken
    }
  }
`);

export const LoginWithGoogleDocument = graphql(`
  mutation LoginWithGoogle($code: String!, $redirectUri: String!) {
    loginWithGoogle(code: $code, redirectUri: $redirectUri) {
      token
    }
  }
`);

export const DeleteAccountDocument = graphql(`
  mutation DeleteAccount {
    deleteAccount
  }
`);
