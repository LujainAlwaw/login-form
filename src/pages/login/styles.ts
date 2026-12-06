import styled from "styled-components";

export const LoginPageStyles = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: var(--bg-page-gradient);

  .login-card {
    width: 100%;
    max-width: 390px;
    padding: 36px 34px 32px;
    border-radius: var(--radius-card);
    background-color: var(--bg-card);
    box-shadow: 0 22px 45px rgba(36, 22, 9, 0.32);
  }

  .avatar-wrapper {
    width: 68px;
    height: 68px;
    margin: 0 auto 24px;
    border-radius: 50%;
    background: linear-gradient(145deg, #b68452, #58310e);
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 6px 14px rgba(58, 34, 12, 0.25);

    svg {
      width: 42px;
      height: 42px;
      color: #f3e6d6;
    }
  }

  .options-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin: 4px 0 22px;
    font-size: 12px;

    .forgot-link {
      color: var(--text-muted);
      text-decoration: none;

      &:hover {
        color: var(--text-primary);
        text-decoration: underline;
      }
    }
  }
`;