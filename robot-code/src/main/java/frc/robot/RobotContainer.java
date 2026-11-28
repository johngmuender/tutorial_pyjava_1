// Copyright (c) FIRST and other WPILib contributors.
// Open Source Software; you can modify and/or share it under the terms of
// the WPILib BSD license file in the root directory of this project.

package frc.robot;

import edu.wpi.first.wpilibj2.command.button.CommandXboxController;
import frc.robot.Constants.OperatorConstants;
import frc.robot.subsystems.DriveSubsystem;

public class RobotContainer {
  private final DriveSubsystem m_drive = new DriveSubsystem();

  private final CommandXboxController m_driverController =
      new CommandXboxController(OperatorConstants.kDriverControllerPort);

  public RobotContainer() {
    configureBindings();
  }

  private void configureBindings() {
    // Runs every 20 ms whenever nothing else is using the drivetrain.
    // Pushing a stick forward gives a negative Y value, so we flip the sign.
    m_drive.setDefaultCommand(
        m_drive.run(
            () -> m_drive.tankDrive(-m_driverController.getLeftY(), -m_driverController.getRightY())));

    // Hold A to creep forward slowly (method reference). Release and the default command returns.
    m_driverController.a().whileTrue(m_drive.run(m_drive::creep));
  }
}
