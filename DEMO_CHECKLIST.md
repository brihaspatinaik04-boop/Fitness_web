# FitForge: Final Demo Checklist

Ensure these 8 steps are verified before going live for judges or stakeholders.

### 📋 Pre-Demo Verification

1.  **[ ] Run Smoke Test Suite**
    Execute `bash tests/smoke_test.sh` and ensure 6/6 checks pass.
    
2.  **[ ] Verify Stripe Configuration**
    Confirm the Stripe CLI is active (`stripe listen`) and forwarding to `localhost:3001/payments/webhook`. Verify `.env` has the correct `STRIPE_WEBHOOK_SECRET`.

3.  **[ ] Check Real-Time Animations**
    Navigate to the **Hydration** page and click "+" 3 times. Ensure the SVG bottle fill rises smoothly and transitions from orange to blue.

4.  **[ ] Validate Auth State Transitions**
    Log in as a test user and ensure the "Get Started" button in the Navbar changes to your **User Portal** button.

5.  **[ ] Mobile View Audit**
    Open Chrome DevTools (F12) and set the viewport to **375px (iPhone SE/12)**. Verify the hamburger menu works and charts scale without horizontal overflow.

6.  **[ ] 11-Page Load Test**
    Click through all 11 core portals (Home, Workouts, Nutrition, Hydration, Dashboard, Activity, Pricing, Support, Auth, Payment Success, Admin Placeholder). Ensure 0 console errors (Red text) in DevTools.

7.  **[ ] BMI Calculator Edge Case**
    Enter Height: `180cm`, Weight: `80kg`. Confirm the result is `24.7` (Green/Normal) and the indicator bar is correctly positioned.

8.  **[ ] Clean State Cleanup**
    Clear current browser local storage and cookies to ensure the demo starts from the splash screen/Home page, not an old session.

---

**Tip:** If any chart fails to load, refresh the browser once to re-initialize the Recharts ResponsiveContainer!
