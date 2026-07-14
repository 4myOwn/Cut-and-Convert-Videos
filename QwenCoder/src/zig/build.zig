const std = @import("std");

pub fn build(b: *std.Build) void {
    // Target the current system (Windows by default for this project)
    const target = b.standardTargetOptions(.{});
    const optimize = b.standardOptimizeOption(.{});

    // Build the main executable (for testing)
    const exe = b.addExecutable(.{
        .name = "video-encoder",
        .root_source_file = b.path("src/main.zig"),
        .target = target,
        .optimize = optimize,
    });

    // Link against FFmpeg libraries (when available)
    // Uncomment these when you have FFmpeg installed and linked
    // exe.linkSystemLibrary("avcodec");
    // exe.linkSystemLibrary("avformat");
    // exe.linkSystemLibrary("avutil");
    // exe.linkSystemLibrary("swscale");
    // exe.linkSystemLibrary("swresample");

    // Install the executable
    b.installArtifact(exe);

    // Build as a static library for Node-API binding
    const lib = b.addStaticLibrary(.{
        .name = "video_encoder_lib",
        .root_source_file = b.path("src/main.zig"),
        .target = target,
        .optimize = optimize,
    });

    // Enable C compatibility for Node-API
    lib.root_module.export_table = true;

    // Install the library
    b.installArtifact(lib);

    // Create a run step for testing
    const run_cmd = b.addRunArtifact(exe);
    run_cmd.step.dependOn(b.getInstallStep());

    if (b.args) |args| {
        run_cmd.addArgs(args);
    }

    const run_step = b.step("run", "Run the video encoder");
    run_step.dependOn(&run_cmd.step);

    // Unit tests
    const unit_tests = b.addTest(.{
        .root_source_file = b.path("src/main.zig"),
        .target = target,
        .optimize = optimize,
    });

    const run_unit_tests = b.addRunArtifact(unit_tests);
    const test_step = b.step("test", "Run unit tests");
    test_step.dependOn(&run_unit_tests.step);
}
