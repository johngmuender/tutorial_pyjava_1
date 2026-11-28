// Copyright (c) FIRST and other WPILib contributors.
// Open Source Software; you can modify and/or share it under the terms of
// the WPILib BSD license file in the root directory of this project.

package frc.robot;

import edu.wpi.first.wpilibj2.command.Command;
import edu.wpi.first.wpilibj2.command.Commands;
import edu.wpi.first.wpilibj2.command.button.CommandXboxController;
import frc.robot.subsystems.DriveSubsystem;

/** The same tank-drive command, written with Commands.run instead of subsystem.run. */
public final class DriveAlternatives {
  private DriveAlternatives() {}

  public static Command tankDriveWithCommandsRun(
      DriveSubsystem drive, CommandXboxController controller) {
    return Commands.run(
        () -> drive.tankDrive(-controller.getLeftY(), -controller.getRightY()), drive);
  }
}
