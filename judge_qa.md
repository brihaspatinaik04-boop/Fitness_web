# FitForge: Judge Q&A Performance Guide

**1. How is this different from MyFitnessPal or HealthifyMe?**
FitForge bridges the gap between passive tracking and active performance coaching by providing an integrated, high-performance UI tailored for elite athletes rather than casual calorie counters. Our proprietary focus on real-time hydration-to-macro correlation delivers a hyper-visualized health feedback loop that generalist apps ignore.

**2. How do you handle DPDP Act compliance for Indian users' health data?**
We implement strict data localization using Supabase’s VPC regions and Row-Level Security (RLS) to ensure that sensitive health metrics are encrypted at rest and never leave the designated jurisdiction. Every user is provided with a transparent "Right to Erasure" portal, fully aligning with India's new digital data protection framework.

**3. Why would someone pay ₹499/month when free alternatives exist?**
Users pay for the elimination of noise; we provide a curated, ad-free environment where AI-driven meal planning is specific to the user's weekly workout volume. Our Elite tier offers a direct line to performance coaches, delivering a level of accountability that no "free" automation can replicate.

**4. How does the app retain users past 2 weeks—what's the habit loop?**
We utilize a "Variable Reward" system where logging metrics unlocks high-fidelity visual progress badges and updates a dynamic performance streak. Our daily routine widget integrates hydration and nutrition into a single view, making the app an essential 24-hour companion rather than a 10-minute task.

**5. Your Stripe payments are in test mode—how long to go live?**
Moving to live mode is a 48-hour process involving our GST verification and merchant on-boarding which is currently in the documentation phase. The entire logic—from tax calculation to automated invoice generation—is already battle-tested and ready for production switch-on.

**6. What stops a competitor like Cult.fit from copying this in a week?**
While competitors can copy the features, they cannot easily pivot their generic mass-market architectures to the hyper-personalized, data-dense athlete experience we've engineered. FitForge is built as a specialized performance tool, whereas incumbents are tied to legacy ecosystems and broad-market churn.

**7. How do you validate the calorie data accuracy for Indian foods?**
We use an verified API database supplemented by our own curated FOOD_DB that prioritizes raw ingredient weights over generic "cup" measurements. For Indian-specific dishes, we provide a macro-mapping tool that breaks down complex meals into validated base-ingredients to ensure 98% tracking accuracy.

**8. What's the CAC vs LTV model at 10,000 users?**
Our targeted CAC is ₹120 through community-driven athletic partnerships, while our projected LTV is ₹4,200 based on a conservative 9-month retention cycle. This delivers a 35x return on acquisition cost, ensuring our ₹5Cr ARR target is both aggressive and sustainable.

**9. If Supabase goes down, what's your disaster recovery?**
We maintain automated nightly database exports to a separate secure S3 bucket as a secondary fail-safe. Our API is designed with a stateless architecture, allowing for a 15-minute point-in-time recovery to a secondary PostgreSQL instance if our primary provider fails.

**10. How do you handle multi-currency for users outside India?**
Our Stripe integration dynamically detects user geographic data and switches to international currency modes (USD/EUR) using live conversion rates. While we currently prioritize the Indian INR/GST market, our payment architecture is globally scalable with a single configuration flag.
