import { defineConfig } from "vite";
import { resolve } from "path";

const pages = {
  main: resolve(__dirname, "index.html"),
  mobile_adaptive_planner: resolve(__dirname, "mobile/adaptive-planner.html"),
  mobile_adherence_rewards: resolve(__dirname, "mobile/adherence-rewards.html"),
  mobile_alarms_focus: resolve(__dirname, "mobile/alarms-focus.html"),
  mobile_cutoff_predictor: resolve(__dirname, "mobile/cutoff-predictor.html"),
  mobile_daily_gs_hub: resolve(__dirname, "mobile/daily-gs-hub.html"),
  mobile_error_vault: resolve(__dirname, "mobile/error-vault.html"),
  mobile_formula_flashcards: resolve(__dirname, "mobile/formula-flashcards.html"),
  mobile_gs_flash_quiz: resolve(__dirname, "mobile/gs-flash-quiz.html"),
  mobile_index: resolve(__dirname, "mobile/index.html"),
  mobile_mastery_gate: resolve(__dirname, "mobile/mastery-gate.html"),
  mobile_mentor_mode: resolve(__dirname, "mobile/mentor-mode.html"),
  mobile_mock_engine: resolve(__dirname, "mobile/mock-engine.html"),
  mobile_notebooklm_bridge: resolve(__dirname, "mobile/notebooklm-bridge.html"),
  mobile_playground: resolve(__dirname, "mobile/playground.html"),
  mobile_post_test_analytics: resolve(__dirname, "mobile/post-test-analytics.html"),
  mobile_syllabus_tree: resolve(__dirname, "mobile/syllabus-tree.html"),
  mobile_wellness_exports: resolve(__dirname, "mobile/wellness-exports.html"),
  admin_index: resolve(__dirname, "admin/index.html"),
  admin_reschedules: resolve(__dirname, "admin/reschedules.html"),
  admin_roast_config: resolve(__dirname, "admin/roast-config.html"),
  admin_student_detail: resolve(__dirname, "admin/student-detail.html"),
  admin_study_plans: resolve(__dirname, "admin/study-plans.html"),
};

export default defineConfig({
  root: ".",
  publicDir: "public",
  server: {
    host: true,
    port: 5173,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: { input: pages },
  },
});
