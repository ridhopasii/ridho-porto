import { afterEach, expect, it, vi } from "vitest";
import { CURATED_PROJECTS } from "@/common/constants/curated";
import { getProjectsData, getProjectsDataBySlug } from "./projects";

const { select, maybeSingle } = vi.hoisted(() => ({
  select: vi.fn(),
  maybeSingle: vi.fn(),
}));

vi.mock("@/common/utils/serverPublic", () => ({
  createPublicClient: () => ({ from: () => ({ select }) }),
}));

afterEach(() => {
  vi.restoreAllMocks();
});

it.each(["empty", "error", "throw"])("keeps curated projects on %s", async (mode) => {
  const log = vi.spyOn(console, "error").mockImplementation(() => {});
  const error = mode === "empty" ? null : { message: "denied", code: "42501" };
  if (mode === "throw") {
    select.mockRejectedValueOnce(error);
    maybeSingle.mockRejectedValueOnce(error);
  } else {
    select.mockResolvedValueOnce({ data: [], error });
    maybeSingle.mockResolvedValueOnce({ data: null, error });
  }
  select.mockReturnValueOnce({ eq: () => ({ maybeSingle }) });

  expect(await getProjectsData()).toEqual(CURATED_PROJECTS);
  expect(await getProjectsDataBySlug(CURATED_PROJECTS[0].slug)).toEqual(CURATED_PROJECTS[0]);
  expect(log).toHaveBeenCalledTimes(error ? 2 : 0);
  if (error) {
    for (const operation of ["getProjectsData", "getProjectsDataBySlug"]) {
      expect(log).toHaveBeenCalledWith("Supabase Project", { operation, ...error });
    }
  }
});
