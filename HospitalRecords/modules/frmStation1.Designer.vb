<Global.Microsoft.VisualBasic.CompilerServices.DesignerGenerated()> _
Partial Class frmStation1
    Inherits System.Windows.Forms.Form

    'Form overrides dispose to clean up the component list.
    <System.Diagnostics.DebuggerNonUserCode()> _
    Protected Overrides Sub Dispose(ByVal disposing As Boolean)
        Try
            If disposing AndAlso components IsNot Nothing Then
                components.Dispose()
            End If
        Finally
            MyBase.Dispose(disposing)
        End Try
    End Sub

    'Required by the Windows Form Designer
    Private components As System.ComponentModel.IContainer

    'NOTE: The following procedure is required by the Windows Form Designer
    'It can be modified using the Windows Form Designer.  
    'Do not modify it using the code editor.
    <System.Diagnostics.DebuggerStepThrough()> _
    Private Sub InitializeComponent()
        Me.Label1 = New System.Windows.Forms.Label()
        Me.lblstation = New System.Windows.Forms.Label()
        Me.dtgListmedication = New System.Windows.Forms.DataGridView()
        Me.TableLayoutPanel1 = New System.Windows.Forms.TableLayoutPanel()
        Me.dtgNurseNotes = New System.Windows.Forms.DataGridView()
        Me.dtgIVFRecord = New System.Windows.Forms.DataGridView()
        Me.Label4 = New System.Windows.Forms.Label()
        Me.Label3 = New System.Windows.Forms.Label()
        Me.DataGridView3 = New System.Windows.Forms.DataGridView()
        Me.btnMedicalChecklist = New System.Windows.Forms.Button()
        Me.btnIVFRecord = New System.Windows.Forms.Button()
        Me.btnResultRec = New System.Windows.Forms.Button()
        Me.Label6 = New System.Windows.Forms.Label()
        Me.Label7 = New System.Windows.Forms.Label()
        Me.Label5 = New System.Windows.Forms.Label()
        Me.dtgListPRNRec = New System.Windows.Forms.DataGridView()
        Me.dtgListBPRec = New System.Windows.Forms.DataGridView()
        Me.Label2 = New System.Windows.Forms.Label()
        Me.btnPrmNew = New System.Windows.Forms.Button()
        Me.btnBPrec = New System.Windows.Forms.Button()
        Me.dtgMenu = New System.Windows.Forms.DataGridView()
        Me.Label9 = New System.Windows.Forms.Label()
        Me.dtglistPatients = New System.Windows.Forms.DataGridView()
        Me.btnSave = New System.Windows.Forms.Button()
        Me.btnClose = New System.Windows.Forms.Button()
        CType(Me.dtgListmedication, System.ComponentModel.ISupportInitialize).BeginInit()
        Me.TableLayoutPanel1.SuspendLayout()
        CType(Me.dtgNurseNotes, System.ComponentModel.ISupportInitialize).BeginInit()
        CType(Me.dtgIVFRecord, System.ComponentModel.ISupportInitialize).BeginInit()
        CType(Me.DataGridView3, System.ComponentModel.ISupportInitialize).BeginInit()
        CType(Me.dtgListPRNRec, System.ComponentModel.ISupportInitialize).BeginInit()
        CType(Me.dtgListBPRec, System.ComponentModel.ISupportInitialize).BeginInit()
        CType(Me.dtgMenu, System.ComponentModel.ISupportInitialize).BeginInit()
        CType(Me.dtglistPatients, System.ComponentModel.ISupportInitialize).BeginInit()
        Me.SuspendLayout()
        '
        'Label1
        '
        Me.Label1.AutoSize = True
        Me.Label1.Dock = System.Windows.Forms.DockStyle.Top
        Me.Label1.Font = New System.Drawing.Font("Microsoft Sans Serif", 15.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label1.Location = New System.Drawing.Point(0, 0)
        Me.Label1.Name = "Label1"
        Me.Label1.Size = New System.Drawing.Size(80, 25)
        Me.Label1.TabIndex = 1
        Me.Label1.Text = "Station"
        Me.Label1.TextAlign = System.Drawing.ContentAlignment.MiddleLeft
        '
        'lblstation
        '
        Me.lblstation.AutoSize = True
        Me.lblstation.Font = New System.Drawing.Font("Microsoft Sans Serif", 15.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.lblstation.Location = New System.Drawing.Point(86, 0)
        Me.lblstation.Name = "lblstation"
        Me.lblstation.Size = New System.Drawing.Size(24, 25)
        Me.lblstation.TabIndex = 2
        Me.lblstation.Text = "1"
        '
        'dtgListmedication
        '
        Me.dtgListmedication.AllowUserToAddRows = False
        Me.dtgListmedication.AllowUserToDeleteRows = False
        Me.dtgListmedication.AllowUserToResizeColumns = False
        Me.dtgListmedication.AllowUserToResizeRows = False
        Me.dtgListmedication.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.AllCells
        Me.dtgListmedication.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize
        Me.dtgListmedication.Dock = System.Windows.Forms.DockStyle.Fill
        Me.dtgListmedication.EditMode = System.Windows.Forms.DataGridViewEditMode.EditProgrammatically
        Me.dtgListmedication.Location = New System.Drawing.Point(3, 61)
        Me.dtgListmedication.MultiSelect = False
        Me.dtgListmedication.Name = "dtgListmedication"
        Me.dtgListmedication.RowHeadersVisible = False
        Me.dtgListmedication.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect
        Me.dtgListmedication.Size = New System.Drawing.Size(305, 126)
        Me.dtgListmedication.TabIndex = 0
        '
        'TableLayoutPanel1
        '
        Me.TableLayoutPanel1.ColumnCount = 3
        Me.TableLayoutPanel1.ColumnStyles.Add(New System.Windows.Forms.ColumnStyle())
        Me.TableLayoutPanel1.ColumnStyles.Add(New System.Windows.Forms.ColumnStyle(System.Windows.Forms.SizeType.Percent, 70.0!))
        Me.TableLayoutPanel1.ColumnStyles.Add(New System.Windows.Forms.ColumnStyle(System.Windows.Forms.SizeType.Percent, 30.0!))
        Me.TableLayoutPanel1.Controls.Add(Me.dtgNurseNotes, 0, 6)
        Me.TableLayoutPanel1.Controls.Add(Me.dtgIVFRecord, 1, 6)
        Me.TableLayoutPanel1.Controls.Add(Me.Label4, 2, 0)
        Me.TableLayoutPanel1.Controls.Add(Me.Label3, 1, 0)
        Me.TableLayoutPanel1.Controls.Add(Me.DataGridView3, 2, 6)
        Me.TableLayoutPanel1.Controls.Add(Me.btnMedicalChecklist, 0, 5)
        Me.TableLayoutPanel1.Controls.Add(Me.btnIVFRecord, 1, 5)
        Me.TableLayoutPanel1.Controls.Add(Me.btnResultRec, 2, 5)
        Me.TableLayoutPanel1.Controls.Add(Me.Label6, 0, 4)
        Me.TableLayoutPanel1.Controls.Add(Me.Label7, 1, 4)
        Me.TableLayoutPanel1.Controls.Add(Me.Label5, 2, 4)
        Me.TableLayoutPanel1.Controls.Add(Me.dtgListmedication, 0, 3)
        Me.TableLayoutPanel1.Controls.Add(Me.dtgListPRNRec, 1, 3)
        Me.TableLayoutPanel1.Controls.Add(Me.dtgListBPRec, 2, 3)
        Me.TableLayoutPanel1.Controls.Add(Me.Label2, 0, 0)
        Me.TableLayoutPanel1.Controls.Add(Me.btnPrmNew, 1, 1)
        Me.TableLayoutPanel1.Controls.Add(Me.btnBPrec, 2, 1)
        Me.TableLayoutPanel1.Dock = System.Windows.Forms.DockStyle.Fill
        Me.TableLayoutPanel1.Location = New System.Drawing.Point(271, 25)
        Me.TableLayoutPanel1.Name = "TableLayoutPanel1"
        Me.TableLayoutPanel1.RowCount = 7
        Me.TableLayoutPanel1.RowStyles.Add(New System.Windows.Forms.RowStyle(System.Windows.Forms.SizeType.Absolute, 27.0!))
        Me.TableLayoutPanel1.RowStyles.Add(New System.Windows.Forms.RowStyle(System.Windows.Forms.SizeType.Percent, 7.197943!))
        Me.TableLayoutPanel1.RowStyles.Add(New System.Windows.Forms.RowStyle())
        Me.TableLayoutPanel1.RowStyles.Add(New System.Windows.Forms.RowStyle(System.Windows.Forms.SizeType.Percent, 30.10204!))
        Me.TableLayoutPanel1.RowStyles.Add(New System.Windows.Forms.RowStyle(System.Windows.Forms.SizeType.Percent, 6.377551!))
        Me.TableLayoutPanel1.RowStyles.Add(New System.Windows.Forms.RowStyle(System.Windows.Forms.SizeType.Percent, 7.908163!))
        Me.TableLayoutPanel1.RowStyles.Add(New System.Windows.Forms.RowStyle(System.Windows.Forms.SizeType.Percent, 48.07198!))
        Me.TableLayoutPanel1.Size = New System.Drawing.Size(687, 465)
        Me.TableLayoutPanel1.TabIndex = 5
        '
        'dtgNurseNotes
        '
        Me.dtgNurseNotes.AllowUserToAddRows = False
        Me.dtgNurseNotes.AllowUserToDeleteRows = False
        Me.dtgNurseNotes.AllowUserToResizeColumns = False
        Me.dtgNurseNotes.AllowUserToResizeRows = False
        Me.dtgNurseNotes.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.AllCells
        Me.dtgNurseNotes.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize
        Me.dtgNurseNotes.Dock = System.Windows.Forms.DockStyle.Fill
        Me.dtgNurseNotes.EditMode = System.Windows.Forms.DataGridViewEditMode.EditProgrammatically
        Me.dtgNurseNotes.Location = New System.Drawing.Point(3, 255)
        Me.dtgNurseNotes.Name = "dtgNurseNotes"
        Me.dtgNurseNotes.RowHeadersVisible = False
        Me.dtgNurseNotes.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect
        Me.dtgNurseNotes.Size = New System.Drawing.Size(305, 207)
        Me.dtgNurseNotes.TabIndex = 11
        '
        'dtgIVFRecord
        '
        Me.dtgIVFRecord.AllowUserToAddRows = False
        Me.dtgIVFRecord.AllowUserToDeleteRows = False
        Me.dtgIVFRecord.AllowUserToResizeColumns = False
        Me.dtgIVFRecord.AllowUserToResizeRows = False
        Me.dtgIVFRecord.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.AllCells
        Me.dtgIVFRecord.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize
        Me.dtgIVFRecord.Dock = System.Windows.Forms.DockStyle.Fill
        Me.dtgIVFRecord.EditMode = System.Windows.Forms.DataGridViewEditMode.EditProgrammatically
        Me.dtgIVFRecord.Location = New System.Drawing.Point(314, 255)
        Me.dtgIVFRecord.Name = "dtgIVFRecord"
        Me.dtgIVFRecord.RowHeadersVisible = False
        Me.dtgIVFRecord.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect
        Me.dtgIVFRecord.Size = New System.Drawing.Size(257, 207)
        Me.dtgIVFRecord.TabIndex = 11
        '
        'Label4
        '
        Me.Label4.Anchor = CType(((System.Windows.Forms.AnchorStyles.Top Or System.Windows.Forms.AnchorStyles.Left) _
            Or System.Windows.Forms.AnchorStyles.Right), System.Windows.Forms.AnchorStyles)
        Me.Label4.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label4.Location = New System.Drawing.Point(577, 0)
        Me.Label4.Name = "Label4"
        Me.Label4.Size = New System.Drawing.Size(107, 23)
        Me.Label4.TabIndex = 5
        Me.Label4.Text = "BP Record"
        '
        'Label3
        '
        Me.Label3.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label3.Location = New System.Drawing.Point(314, 0)
        Me.Label3.Name = "Label3"
        Me.Label3.Size = New System.Drawing.Size(257, 23)
        Me.Label3.TabIndex = 13
        Me.Label3.Text = "PRM Medication Record"
        '
        'DataGridView3
        '
        Me.DataGridView3.AllowUserToAddRows = False
        Me.DataGridView3.AllowUserToDeleteRows = False
        Me.DataGridView3.AllowUserToResizeColumns = False
        Me.DataGridView3.AllowUserToResizeRows = False
        Me.DataGridView3.Anchor = CType((((System.Windows.Forms.AnchorStyles.Top Or System.Windows.Forms.AnchorStyles.Bottom) _
            Or System.Windows.Forms.AnchorStyles.Left) _
            Or System.Windows.Forms.AnchorStyles.Right), System.Windows.Forms.AnchorStyles)
        Me.DataGridView3.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.AllCells
        Me.DataGridView3.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize
        Me.DataGridView3.EditMode = System.Windows.Forms.DataGridViewEditMode.EditProgrammatically
        Me.DataGridView3.Location = New System.Drawing.Point(577, 255)
        Me.DataGridView3.Name = "DataGridView3"
        Me.DataGridView3.RowHeadersVisible = False
        Me.DataGridView3.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect
        Me.DataGridView3.Size = New System.Drawing.Size(107, 207)
        Me.DataGridView3.TabIndex = 11
        '
        'btnMedicalChecklist
        '
        Me.btnMedicalChecklist.Location = New System.Drawing.Point(3, 221)
        Me.btnMedicalChecklist.Name = "btnMedicalChecklist"
        Me.btnMedicalChecklist.Size = New System.Drawing.Size(75, 23)
        Me.btnMedicalChecklist.TabIndex = 0
        Me.btnMedicalChecklist.Text = "+ New"
        Me.btnMedicalChecklist.UseVisualStyleBackColor = True
        '
        'btnIVFRecord
        '
        Me.btnIVFRecord.Location = New System.Drawing.Point(314, 221)
        Me.btnIVFRecord.Name = "btnIVFRecord"
        Me.btnIVFRecord.Size = New System.Drawing.Size(75, 23)
        Me.btnIVFRecord.TabIndex = 0
        Me.btnIVFRecord.Text = "+ New"
        Me.btnIVFRecord.UseVisualStyleBackColor = True
        '
        'btnResultRec
        '
        Me.btnResultRec.Location = New System.Drawing.Point(577, 221)
        Me.btnResultRec.Name = "btnResultRec"
        Me.btnResultRec.Size = New System.Drawing.Size(75, 23)
        Me.btnResultRec.TabIndex = 0
        Me.btnResultRec.Text = "+ New"
        Me.btnResultRec.UseVisualStyleBackColor = True
        '
        'Label6
        '
        Me.Label6.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle
        Me.Label6.Dock = System.Windows.Forms.DockStyle.Fill
        Me.Label6.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label6.Location = New System.Drawing.Point(3, 190)
        Me.Label6.Name = "Label6"
        Me.Label6.Size = New System.Drawing.Size(305, 28)
        Me.Label6.TabIndex = 7
        Me.Label6.Text = "Nurses Notes"
        '
        'Label7
        '
        Me.Label7.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle
        Me.Label7.Dock = System.Windows.Forms.DockStyle.Fill
        Me.Label7.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label7.Location = New System.Drawing.Point(314, 190)
        Me.Label7.Name = "Label7"
        Me.Label7.Size = New System.Drawing.Size(257, 28)
        Me.Label7.TabIndex = 8
        Me.Label7.Text = "I V F Record"
        '
        'Label5
        '
        Me.Label5.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle
        Me.Label5.Dock = System.Windows.Forms.DockStyle.Fill
        Me.Label5.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label5.Location = New System.Drawing.Point(577, 190)
        Me.Label5.Name = "Label5"
        Me.Label5.Size = New System.Drawing.Size(107, 28)
        Me.Label5.TabIndex = 14
        Me.Label5.Text = "Record Results"
        '
        'dtgListPRNRec
        '
        Me.dtgListPRNRec.AllowUserToAddRows = False
        Me.dtgListPRNRec.AllowUserToDeleteRows = False
        Me.dtgListPRNRec.AllowUserToResizeColumns = False
        Me.dtgListPRNRec.AllowUserToResizeRows = False
        Me.dtgListPRNRec.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.AllCells
        Me.dtgListPRNRec.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize
        Me.dtgListPRNRec.Dock = System.Windows.Forms.DockStyle.Fill
        Me.dtgListPRNRec.EditMode = System.Windows.Forms.DataGridViewEditMode.EditProgrammatically
        Me.dtgListPRNRec.Location = New System.Drawing.Point(314, 61)
        Me.dtgListPRNRec.MultiSelect = False
        Me.dtgListPRNRec.Name = "dtgListPRNRec"
        Me.dtgListPRNRec.RowHeadersVisible = False
        Me.dtgListPRNRec.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect
        Me.dtgListPRNRec.ShowCellErrors = False
        Me.dtgListPRNRec.ShowRowErrors = False
        Me.dtgListPRNRec.Size = New System.Drawing.Size(257, 126)
        Me.dtgListPRNRec.TabIndex = 2
        '
        'dtgListBPRec
        '
        Me.dtgListBPRec.AllowUserToAddRows = False
        Me.dtgListBPRec.AllowUserToDeleteRows = False
        Me.dtgListBPRec.AllowUserToResizeColumns = False
        Me.dtgListBPRec.AllowUserToResizeRows = False
        Me.dtgListBPRec.AutoSizeColumnsMode = System.Windows.Forms.DataGridViewAutoSizeColumnsMode.AllCells
        Me.dtgListBPRec.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize
        Me.dtgListBPRec.Dock = System.Windows.Forms.DockStyle.Fill
        Me.dtgListBPRec.EditMode = System.Windows.Forms.DataGridViewEditMode.EditProgrammatically
        Me.dtgListBPRec.Location = New System.Drawing.Point(577, 61)
        Me.dtgListBPRec.Name = "dtgListBPRec"
        Me.dtgListBPRec.RowHeadersVisible = False
        Me.dtgListBPRec.SelectionMode = System.Windows.Forms.DataGridViewSelectionMode.FullRowSelect
        Me.dtgListBPRec.Size = New System.Drawing.Size(107, 126)
        Me.dtgListBPRec.TabIndex = 1
        '
        'Label2
        '
        Me.Label2.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label2.Location = New System.Drawing.Point(3, 0)
        Me.Label2.Name = "Label2"
        Me.Label2.Size = New System.Drawing.Size(305, 23)
        Me.Label2.TabIndex = 12
        Me.Label2.Text = "Medication and Treatment Record"
        '
        'btnPrmNew
        '
        Me.btnPrmNew.Location = New System.Drawing.Point(314, 30)
        Me.btnPrmNew.Name = "btnPrmNew"
        Me.btnPrmNew.Size = New System.Drawing.Size(75, 22)
        Me.btnPrmNew.TabIndex = 15
        Me.btnPrmNew.Text = "+ New"
        Me.btnPrmNew.UseVisualStyleBackColor = True
        '
        'btnBPrec
        '
        Me.btnBPrec.Location = New System.Drawing.Point(577, 30)
        Me.btnBPrec.Name = "btnBPrec"
        Me.btnBPrec.Size = New System.Drawing.Size(75, 22)
        Me.btnBPrec.TabIndex = 15
        Me.btnBPrec.Text = "+ New"
        Me.btnBPrec.UseVisualStyleBackColor = True
        '
        'dtgMenu
        '
        Me.dtgMenu.BackgroundColor = System.Drawing.SystemColors.ButtonHighlight
        Me.dtgMenu.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize
        Me.dtgMenu.Dock = System.Windows.Forms.DockStyle.Left
        Me.dtgMenu.Location = New System.Drawing.Point(0, 25)
        Me.dtgMenu.MultiSelect = False
        Me.dtgMenu.Name = "dtgMenu"
        Me.dtgMenu.Size = New System.Drawing.Size(125, 465)
        Me.dtgMenu.TabIndex = 6
        '
        'Label9
        '
        Me.Label9.Anchor = CType(((System.Windows.Forms.AnchorStyles.Top Or System.Windows.Forms.AnchorStyles.Left) _
            Or System.Windows.Forms.AnchorStyles.Right), System.Windows.Forms.AnchorStyles)
        Me.Label9.BorderStyle = System.Windows.Forms.BorderStyle.FixedSingle
        Me.Label9.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label9.Location = New System.Drawing.Point(519, 212)
        Me.Label9.Name = "Label9"
        Me.Label9.Size = New System.Drawing.Size(119, 23)
        Me.Label9.TabIndex = 10
        Me.Label9.Text = "Patient"
        '
        'dtglistPatients
        '
        Me.dtglistPatients.ColumnHeadersHeightSizeMode = System.Windows.Forms.DataGridViewColumnHeadersHeightSizeMode.AutoSize
        Me.dtglistPatients.Dock = System.Windows.Forms.DockStyle.Left
        Me.dtglistPatients.Location = New System.Drawing.Point(125, 25)
        Me.dtglistPatients.Name = "dtglistPatients"
        Me.dtglistPatients.Size = New System.Drawing.Size(146, 465)
        Me.dtglistPatients.TabIndex = 11
        '
        'btnSave
        '
        Me.btnSave.Anchor = CType((System.Windows.Forms.AnchorStyles.Top Or System.Windows.Forms.AnchorStyles.Right), System.Windows.Forms.AnchorStyles)
        Me.btnSave.Location = New System.Drawing.Point(12, 165)
        Me.btnSave.Name = "btnSave"
        Me.btnSave.Size = New System.Drawing.Size(113, 31)
        Me.btnSave.TabIndex = 14
        Me.btnSave.Text = "Save"
        Me.btnSave.UseVisualStyleBackColor = True
        '
        'btnClose
        '
        Me.btnClose.Anchor = CType((System.Windows.Forms.AnchorStyles.Top Or System.Windows.Forms.AnchorStyles.Right), System.Windows.Forms.AnchorStyles)
        Me.btnClose.Location = New System.Drawing.Point(12, 212)
        Me.btnClose.Name = "btnClose"
        Me.btnClose.Size = New System.Drawing.Size(113, 31)
        Me.btnClose.TabIndex = 13
        Me.btnClose.Text = "Close"
        Me.btnClose.UseVisualStyleBackColor = True
        '
        'frmStation1
        '
        Me.AutoScaleDimensions = New System.Drawing.SizeF(6.0!, 13.0!)
        Me.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font
        Me.ClientSize = New System.Drawing.Size(958, 490)
        Me.Controls.Add(Me.TableLayoutPanel1)
        Me.Controls.Add(Me.lblstation)
        Me.Controls.Add(Me.dtglistPatients)
        Me.Controls.Add(Me.dtgMenu)
        Me.Controls.Add(Me.Label1)
        Me.Controls.Add(Me.btnSave)
        Me.Controls.Add(Me.btnClose)
        Me.Name = "frmStation1"
        Me.ShowIcon = False
        Me.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen
        Me.Text = "Station"
        Me.WindowState = System.Windows.Forms.FormWindowState.Maximized
        CType(Me.dtgListmedication, System.ComponentModel.ISupportInitialize).EndInit()
        Me.TableLayoutPanel1.ResumeLayout(False)
        CType(Me.dtgNurseNotes, System.ComponentModel.ISupportInitialize).EndInit()
        CType(Me.dtgIVFRecord, System.ComponentModel.ISupportInitialize).EndInit()
        CType(Me.DataGridView3, System.ComponentModel.ISupportInitialize).EndInit()
        CType(Me.dtgListPRNRec, System.ComponentModel.ISupportInitialize).EndInit()
        CType(Me.dtgListBPRec, System.ComponentModel.ISupportInitialize).EndInit()
        CType(Me.dtgMenu, System.ComponentModel.ISupportInitialize).EndInit()
        CType(Me.dtglistPatients, System.ComponentModel.ISupportInitialize).EndInit()
        Me.ResumeLayout(False)
        Me.PerformLayout()

    End Sub
    Friend WithEvents Label1 As System.Windows.Forms.Label
    Friend WithEvents dtgListmedication As System.Windows.Forms.DataGridView
    Friend WithEvents TableLayoutPanel1 As System.Windows.Forms.TableLayoutPanel
    Friend WithEvents dtgListBPRec As System.Windows.Forms.DataGridView
    Friend WithEvents dtgMenu As System.Windows.Forms.DataGridView
    Friend WithEvents dtgListPRNRec As System.Windows.Forms.DataGridView
    Friend WithEvents Label4 As System.Windows.Forms.Label
    Friend WithEvents Label9 As System.Windows.Forms.Label
    Friend WithEvents Label7 As System.Windows.Forms.Label
    Friend WithEvents Label6 As System.Windows.Forms.Label
    Friend WithEvents dtglistPatients As System.Windows.Forms.DataGridView
    Friend WithEvents Label3 As System.Windows.Forms.Label
    Friend WithEvents Label2 As System.Windows.Forms.Label
    Friend WithEvents btnSave As System.Windows.Forms.Button
    Friend WithEvents btnClose As System.Windows.Forms.Button
    Friend WithEvents Label5 As System.Windows.Forms.Label
    Friend WithEvents btnMedicalChecklist As System.Windows.Forms.Button
    Friend WithEvents btnIVFRecord As System.Windows.Forms.Button
    Friend WithEvents btnResultRec As System.Windows.Forms.Button
    Friend WithEvents btnPrmNew As System.Windows.Forms.Button
    Friend WithEvents btnBPrec As System.Windows.Forms.Button
    Friend WithEvents dtgNurseNotes As System.Windows.Forms.DataGridView
    Friend WithEvents dtgIVFRecord As System.Windows.Forms.DataGridView
    Friend WithEvents DataGridView3 As System.Windows.Forms.DataGridView
    Public WithEvents lblstation As Label
End Class
