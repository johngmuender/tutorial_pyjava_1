// Copyright (c) FIRST and other WPILib contributors.
// Open Source Software; you can modify and/or share it under the terms of
// the WPILib BSD license file in the root directory of this project.

package frc.robot.subsystems;

import edu.wpi.first.wpilibj.drive.DifferentialDrive;
import edu.wpi.first.wpilibj.motorcontrol.PWMSparkMax;
import edu.wpi.first.wpilibj2.command.SubsystemBase;
import frc.robot.Constants.DriveConstants;

public class DriveSubsystem extends SubsystemBase {
  private final PWMSparkMax m_leftMotor = new PWMSparkMax(DriveConstants.kLeftMotorPort);
  private final PWMSparkMax m_rightMotor = new PWMSparkMax(DriveConstants.kRightMotorPort);
  private final DifferentialDrive m_drive = new DifferentialDrive(m_leftMotor, m_rightMotor);

  public DriveSubsystem() {
    // The right side is mounted mirrored, so flip it so "forward" is forward on both sides.
    m_rightMotor.setInverted(true);
  }

  /** Drive each side independently. Both values run from -1.0 (full reverse) to 1.0 (full forward). */
  public void tankDrive(double left, double right) {
    m_drive.tankDrive(left, right);
  }

  /** Slow, gentle forward motion. Handy for a "creep" button. */
  public void creep() {
    m_drive.tankDrive(0.3, 0.3);
  }
}
