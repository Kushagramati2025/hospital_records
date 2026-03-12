<Global.Microsoft.VisualBasic.CompilerServices.DesignerGenerated()> _
Partial Class frmDischargeSum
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
        Me.txtHostpitalNum = New System.Windows.Forms.TextBox
        Me.Label1 = New System.Windows.Forms.Label
        Me.txtCaseNum = New System.Windows.Forms.TextBox
        Me.Label2 = New System.Windows.Forms.Label
        Me.Label10 = New System.Windows.Forms.Label
        Me.LBLADMITTINGID = New System.Windows.Forms.Label
        Me.Label3 = New System.Windows.Forms.Label
        Me.txtPatient = New System.Windows.Forms.TextBox
        Me.Label16 = New System.Windows.Forms.Label
        Me.txtAddress = New System.Windows.Forms.TextBox
        Me.Label13 = New System.Windows.Forms.Label
        Me.txtStation = New System.Windows.Forms.TextBox
        Me.Label11 = New System.Windows.Forms.Label
        Me.txtRoom = New System.Windows.Forms.TextBox
        Me.Label12 = New System.Windows.Forms.Label
        Me.txtBed = New System.Windows.Forms.TextBox
        Me.Label5 = New System.Windows.Forms.Label
        Me.txtAdmittingDate = New System.Windows.Forms.TextBox
        Me.Label9 = New System.Windows.Forms.Label
        Me.dtpDischargeDate = New System.Windows.Forms.DateTimePicker
        Me.Label14 = New System.Windows.Forms.Label
        Me.txtNumays = New System.Windows.Forms.TextBox
        Me.Label15 = New System.Windows.Forms.Label
        Me.txtAdmittingClerk = New System.Windows.Forms.TextBox
        Me.Label4 = New System.Windows.Forms.Label
        Me.txtPhysician = New System.Windows.Forms.ComboBox
        Me.Label21 = New System.Windows.Forms.Label
        Me.txtallergicto = New System.Windows.Forms.TextBox
        Me.Label22 = New System.Windows.Forms.Label
        Me.txtdatafurnishby = New System.Windows.Forms.TextBox
        Me.Label20 = New System.Windows.Forms.Label
        Me.txtaddressofinformant = New System.Windows.Forms.TextBox
        Me.Label23 = New System.Windows.Forms.Label
        Me.txtrelationtoPatient = New System.Windows.Forms.TextBox
        Me.Label17 = New System.Windows.Forms.Label
        Me.txtReferredBy = New System.Windows.Forms.TextBox
        Me.Label8 = New System.Windows.Forms.Label
        Me.txtCheifComplaint = New System.Windows.Forms.TextBox
        Me.Label6 = New System.Windows.Forms.Label
        Me.txtadmittingDiagnosis = New System.Windows.Forms.TextBox
        Me.Label18 = New System.Windows.Forms.Label
        Me.txtOtherDiagnosis = New System.Windows.Forms.TextBox
        Me.Label7 = New System.Windows.Forms.Label
        Me.Label24 = New System.Windows.Forms.Label
        Me.txtPrincipalOperation = New System.Windows.Forms.TextBox
        Me.Label25 = New System.Windows.Forms.Label
        Me.txtotherOperation = New System.Windows.Forms.TextBox
        Me.GroupBox1 = New System.Windows.Forms.GroupBox
        Me.rdoDischarge = New System.Windows.Forms.RadioButton
        Me.rdoTransfered = New System.Windows.Forms.RadioButton
        Me.rdoAbsconded = New System.Windows.Forms.RadioButton
        Me.rdoHAMA = New System.Windows.Forms.RadioButton
        Me.GroupBox2 = New System.Windows.Forms.GroupBox
        Me.rdoRecovered = New System.Windows.Forms.RadioButton
        Me.rdoImprove = New System.Windows.Forms.RadioButton
        Me.rdpNo = New System.Windows.Forms.RadioButton
        Me.rdoN48h = New System.Windows.Forms.RadioButton
        Me.rdoAutopsy = New System.Windows.Forms.RadioButton
        Me.rdoP48H = New System.Windows.Forms.RadioButton
        Me.rdoDied = New System.Windows.Forms.RadioButton
        Me.rdoUnImprove = New System.Windows.Forms.RadioButton
        Me.btnSave = New System.Windows.Forms.Button
        Me.btnClose = New System.Windows.Forms.Button
        Me.txtICDRUVCODE = New System.Windows.Forms.RichTextBox
        Me.Label19 = New System.Windows.Forms.Label
        Me.GroupBox3 = New System.Windows.Forms.GroupBox
        Me.GroupBox4 = New System.Windows.Forms.GroupBox
        Me.txtFinalDiagnosis = New System.Windows.Forms.ComboBox
        Me.GroupBox1.SuspendLayout()
        Me.GroupBox2.SuspendLayout()
        Me.GroupBox3.SuspendLayout()
        Me.GroupBox4.SuspendLayout()
        Me.SuspendLayout()
        '
        'txtHostpitalNum
        '
        Me.txtHostpitalNum.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtHostpitalNum.Location = New System.Drawing.Point(296, 12)
        Me.txtHostpitalNum.Name = "txtHostpitalNum"
        Me.txtHostpitalNum.Size = New System.Drawing.Size(203, 21)
        Me.txtHostpitalNum.TabIndex = 0
        '
        'Label1
        '
        Me.Label1.AutoSize = True
        Me.Label1.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label1.Location = New System.Drawing.Point(489, 74)
        Me.Label1.Name = "Label1"
        Me.Label1.Size = New System.Drawing.Size(80, 13)
        Me.Label1.TabIndex = 1
        Me.Label1.Text = "Case Number ::"
        '
        'txtCaseNum
        '
        Me.txtCaseNum.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtCaseNum.Location = New System.Drawing.Point(575, 71)
        Me.txtCaseNum.Name = "txtCaseNum"
        Me.txtCaseNum.Size = New System.Drawing.Size(189, 20)
        Me.txtCaseNum.TabIndex = 0
        '
        'Label2
        '
        Me.Label2.AutoSize = True
        Me.Label2.Font = New System.Drawing.Font("Microsoft Sans Serif", 9.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label2.Location = New System.Drawing.Point(255, 7)
        Me.Label2.Name = "Label2"
        Me.Label2.Size = New System.Drawing.Size(106, 15)
        Me.Label2.TabIndex = 1
        Me.Label2.Text = "Case Number ::"
        '
        'Label10
        '
        Me.Label10.Dock = System.Windows.Forms.DockStyle.Top
        Me.Label10.Font = New System.Drawing.Font("Microsoft Sans Serif", 25.0!, System.Drawing.FontStyle.Bold, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label10.Location = New System.Drawing.Point(0, 0)
        Me.Label10.Name = "Label10"
        Me.Label10.Size = New System.Drawing.Size(791, 68)
        Me.Label10.TabIndex = 4
        Me.Label10.Text = "Discharge Summary"
        Me.Label10.TextAlign = System.Drawing.ContentAlignment.MiddleCenter
        '
        'LBLADMITTINGID
        '
        Me.LBLADMITTINGID.AutoSize = True
        Me.LBLADMITTINGID.ForeColor = System.Drawing.SystemColors.Control
        Me.LBLADMITTINGID.Location = New System.Drawing.Point(812, 9)
        Me.LBLADMITTINGID.Name = "LBLADMITTINGID"
        Me.LBLADMITTINGID.Size = New System.Drawing.Size(45, 13)
        Me.LBLADMITTINGID.TabIndex = 6
        Me.LBLADMITTINGID.Text = "Label11"
        '
        'Label3
        '
        Me.Label3.AutoSize = True
        Me.Label3.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label3.Location = New System.Drawing.Point(79, 20)
        Me.Label3.Name = "Label3"
        Me.Label3.Size = New System.Drawing.Size(49, 13)
        Me.Label3.TabIndex = 49
        Me.Label3.Text = "Patient ::"
        '
        'txtPatient
        '
        Me.txtPatient.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtPatient.Location = New System.Drawing.Point(134, 17)
        Me.txtPatient.Name = "txtPatient"
        Me.txtPatient.Size = New System.Drawing.Size(221, 20)
        Me.txtPatient.TabIndex = 42
        '
        'Label16
        '
        Me.Label16.AutoSize = True
        Me.Label16.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label16.Location = New System.Drawing.Point(366, 20)
        Me.Label16.Name = "Label16"
        Me.Label16.Size = New System.Drawing.Size(57, 13)
        Me.Label16.TabIndex = 51
        Me.Label16.Text = "  Address :"
        '
        'txtAddress
        '
        Me.txtAddress.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtAddress.Location = New System.Drawing.Point(429, 17)
        Me.txtAddress.Name = "txtAddress"
        Me.txtAddress.Size = New System.Drawing.Size(323, 20)
        Me.txtAddress.TabIndex = 50
        '
        'Label13
        '
        Me.Label13.AutoSize = True
        Me.Label13.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label13.Location = New System.Drawing.Point(76, 46)
        Me.Label13.Name = "Label13"
        Me.Label13.Size = New System.Drawing.Size(52, 13)
        Me.Label13.TabIndex = 52
        Me.Label13.Text = " Station ::"
        '
        'txtStation
        '
        Me.txtStation.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtStation.Location = New System.Drawing.Point(134, 43)
        Me.txtStation.Name = "txtStation"
        Me.txtStation.Size = New System.Drawing.Size(109, 20)
        Me.txtStation.TabIndex = 53
        '
        'Label11
        '
        Me.Label11.AutoSize = True
        Me.Label11.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label11.Location = New System.Drawing.Point(253, 46)
        Me.Label11.Name = "Label11"
        Me.Label11.Size = New System.Drawing.Size(81, 13)
        Me.Label11.TabIndex = 48
        Me.Label11.Text = "Room / Ward ::"
        '
        'txtRoom
        '
        Me.txtRoom.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtRoom.Location = New System.Drawing.Point(340, 46)
        Me.txtRoom.Name = "txtRoom"
        Me.txtRoom.Size = New System.Drawing.Size(246, 20)
        Me.txtRoom.TabIndex = 54
        '
        'Label12
        '
        Me.Label12.AutoSize = True
        Me.Label12.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label12.Location = New System.Drawing.Point(600, 50)
        Me.Label12.Name = "Label12"
        Me.Label12.Size = New System.Drawing.Size(35, 13)
        Me.Label12.TabIndex = 44
        Me.Label12.Text = "Bed ::"
        '
        'txtBed
        '
        Me.txtBed.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtBed.Location = New System.Drawing.Point(639, 46)
        Me.txtBed.Name = "txtBed"
        Me.txtBed.Size = New System.Drawing.Size(113, 20)
        Me.txtBed.TabIndex = 55
        '
        'Label5
        '
        Me.Label5.AutoSize = True
        Me.Label5.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label5.Location = New System.Drawing.Point(43, 72)
        Me.Label5.Name = "Label5"
        Me.Label5.Size = New System.Drawing.Size(88, 13)
        Me.Label5.TabIndex = 43
        Me.Label5.Text = " Admitting Date ::"
        '
        'txtAdmittingDate
        '
        Me.txtAdmittingDate.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtAdmittingDate.Location = New System.Drawing.Point(134, 69)
        Me.txtAdmittingDate.Name = "txtAdmittingDate"
        Me.txtAdmittingDate.Size = New System.Drawing.Size(215, 20)
        Me.txtAdmittingDate.TabIndex = 56
        '
        'Label9
        '
        Me.Label9.AutoSize = True
        Me.Label9.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label9.Location = New System.Drawing.Point(355, 72)
        Me.Label9.Name = "Label9"
        Me.Label9.Size = New System.Drawing.Size(93, 13)
        Me.Label9.TabIndex = 47
        Me.Label9.Text = " Discharge Date ::"
        '
        'dtpDischargeDate
        '
        Me.dtpDischargeDate.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.dtpDischargeDate.Format = System.Windows.Forms.DateTimePickerFormat.[Short]
        Me.dtpDischargeDate.Location = New System.Drawing.Point(454, 69)
        Me.dtpDischargeDate.Name = "dtpDischargeDate"
        Me.dtpDischargeDate.Size = New System.Drawing.Size(121, 20)
        Me.dtpDischargeDate.TabIndex = 57
        '
        'Label14
        '
        Me.Label14.AutoSize = True
        Me.Label14.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label14.Location = New System.Drawing.Point(577, 73)
        Me.Label14.Name = "Label14"
        Me.Label14.Size = New System.Drawing.Size(94, 13)
        Me.Label14.TabIndex = 66
        Me.Label14.Text = "Number Of Days ::"
        '
        'txtNumays
        '
        Me.txtNumays.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtNumays.Location = New System.Drawing.Point(673, 69)
        Me.txtNumays.Name = "txtNumays"
        Me.txtNumays.Size = New System.Drawing.Size(79, 20)
        Me.txtNumays.TabIndex = 58
        '
        'Label15
        '
        Me.Label15.AutoSize = True
        Me.Label15.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label15.Location = New System.Drawing.Point(383, 98)
        Me.Label15.Name = "Label15"
        Me.Label15.Size = New System.Drawing.Size(89, 13)
        Me.Label15.TabIndex = 62
        Me.Label15.Text = " Admitting Clerk ::"
        '
        'txtAdmittingClerk
        '
        Me.txtAdmittingClerk.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtAdmittingClerk.Location = New System.Drawing.Point(472, 95)
        Me.txtAdmittingClerk.Name = "txtAdmittingClerk"
        Me.txtAdmittingClerk.Size = New System.Drawing.Size(280, 20)
        Me.txtAdmittingClerk.TabIndex = 59
        '
        'Label4
        '
        Me.Label4.AutoSize = True
        Me.Label4.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label4.Location = New System.Drawing.Point(22, 98)
        Me.Label4.Name = "Label4"
        Me.Label4.Size = New System.Drawing.Size(109, 13)
        Me.Label4.TabIndex = 45
        Me.Label4.Text = "Attending Physician ::"
        '
        'txtPhysician
        '
        Me.txtPhysician.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtPhysician.FormattingEnabled = True
        Me.txtPhysician.Location = New System.Drawing.Point(134, 95)
        Me.txtPhysician.Name = "txtPhysician"
        Me.txtPhysician.Size = New System.Drawing.Size(249, 21)
        Me.txtPhysician.TabIndex = 61
        '
        'Label21
        '
        Me.Label21.AutoSize = True
        Me.Label21.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label21.Location = New System.Drawing.Point(66, 123)
        Me.Label21.Name = "Label21"
        Me.Label21.Size = New System.Drawing.Size(62, 13)
        Me.Label21.TabIndex = 70
        Me.Label21.Text = "Allergic to ::"
        '
        'txtallergicto
        '
        Me.txtallergicto.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtallergicto.Location = New System.Drawing.Point(134, 122)
        Me.txtallergicto.Name = "txtallergicto"
        Me.txtallergicto.Size = New System.Drawing.Size(179, 20)
        Me.txtallergicto.TabIndex = 63
        '
        'Label22
        '
        Me.Label22.AutoSize = True
        Me.Label22.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label22.Location = New System.Drawing.Point(328, 125)
        Me.Label22.Name = "Label22"
        Me.Label22.Size = New System.Drawing.Size(91, 13)
        Me.Label22.TabIndex = 73
        Me.Label22.Text = "Data Furnish By ::"
        '
        'txtdatafurnishby
        '
        Me.txtdatafurnishby.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtdatafurnishby.Location = New System.Drawing.Point(429, 123)
        Me.txtdatafurnishby.Name = "txtdatafurnishby"
        Me.txtdatafurnishby.Size = New System.Drawing.Size(323, 20)
        Me.txtdatafurnishby.TabIndex = 64
        '
        'Label20
        '
        Me.Label20.AutoSize = True
        Me.Label20.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label20.Location = New System.Drawing.Point(13, 152)
        Me.Label20.Name = "Label20"
        Me.Label20.Size = New System.Drawing.Size(115, 13)
        Me.Label20.TabIndex = 69
        Me.Label20.Text = " Address of informant ::"
        '
        'txtaddressofinformant
        '
        Me.txtaddressofinformant.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtaddressofinformant.Location = New System.Drawing.Point(134, 148)
        Me.txtaddressofinformant.Name = "txtaddressofinformant"
        Me.txtaddressofinformant.Size = New System.Drawing.Size(221, 20)
        Me.txtaddressofinformant.TabIndex = 65
        '
        'Label23
        '
        Me.Label23.AutoSize = True
        Me.Label23.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label23.Location = New System.Drawing.Point(361, 152)
        Me.Label23.Name = "Label23"
        Me.Label23.Size = New System.Drawing.Size(103, 13)
        Me.Label23.TabIndex = 74
        Me.Label23.Text = "Relation to Patient ::"
        '
        'txtrelationtoPatient
        '
        Me.txtrelationtoPatient.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtrelationtoPatient.Location = New System.Drawing.Point(470, 149)
        Me.txtrelationtoPatient.Name = "txtrelationtoPatient"
        Me.txtrelationtoPatient.Size = New System.Drawing.Size(282, 20)
        Me.txtrelationtoPatient.TabIndex = 67
        '
        'Label17
        '
        Me.Label17.AutoSize = True
        Me.Label17.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label17.Location = New System.Drawing.Point(56, 177)
        Me.Label17.Name = "Label17"
        Me.Label17.Size = New System.Drawing.Size(72, 13)
        Me.Label17.TabIndex = 60
        Me.Label17.Text = "Referred By ::"
        '
        'txtReferredBy
        '
        Me.txtReferredBy.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtReferredBy.Location = New System.Drawing.Point(134, 174)
        Me.txtReferredBy.Name = "txtReferredBy"
        Me.txtReferredBy.Size = New System.Drawing.Size(282, 20)
        Me.txtReferredBy.TabIndex = 68
        '
        'Label8
        '
        Me.Label8.AutoSize = True
        Me.Label8.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label8.Location = New System.Drawing.Point(426, 177)
        Me.Label8.Name = "Label8"
        Me.Label8.Size = New System.Drawing.Size(89, 13)
        Me.Label8.TabIndex = 46
        Me.Label8.Text = "Chief Complaint ::"
        '
        'txtCheifComplaint
        '
        Me.txtCheifComplaint.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtCheifComplaint.Location = New System.Drawing.Point(521, 174)
        Me.txtCheifComplaint.Name = "txtCheifComplaint"
        Me.txtCheifComplaint.Size = New System.Drawing.Size(231, 20)
        Me.txtCheifComplaint.TabIndex = 88
        '
        'Label6
        '
        Me.Label6.AutoSize = True
        Me.Label6.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label6.Location = New System.Drawing.Point(17, 26)
        Me.Label6.Name = "Label6"
        Me.Label6.Size = New System.Drawing.Size(114, 13)
        Me.Label6.TabIndex = 77
        Me.Label6.Text = "Admitting  Diagnosis :: "
        '
        'txtadmittingDiagnosis
        '
        Me.txtadmittingDiagnosis.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtadmittingDiagnosis.Location = New System.Drawing.Point(134, 19)
        Me.txtadmittingDiagnosis.Name = "txtadmittingDiagnosis"
        Me.txtadmittingDiagnosis.Size = New System.Drawing.Size(270, 20)
        Me.txtadmittingDiagnosis.TabIndex = 87
        '
        'Label18
        '
        Me.Label18.AutoSize = True
        Me.Label18.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label18.Location = New System.Drawing.Point(43, 74)
        Me.Label18.Name = "Label18"
        Me.Label18.Size = New System.Drawing.Size(88, 13)
        Me.Label18.TabIndex = 79
        Me.Label18.Text = "Other Diagnosis :"
        '
        'txtOtherDiagnosis
        '
        Me.txtOtherDiagnosis.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtOtherDiagnosis.Location = New System.Drawing.Point(134, 71)
        Me.txtOtherDiagnosis.Name = "txtOtherDiagnosis"
        Me.txtOtherDiagnosis.Size = New System.Drawing.Size(271, 20)
        Me.txtOtherDiagnosis.TabIndex = 80
        '
        'Label7
        '
        Me.Label7.AutoSize = True
        Me.Label7.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label7.Location = New System.Drawing.Point(41, 48)
        Me.Label7.Name = "Label7"
        Me.Label7.Size = New System.Drawing.Size(87, 13)
        Me.Label7.TabIndex = 76
        Me.Label7.Text = "Final Diagnosis ::"
        '
        'Label24
        '
        Me.Label24.AutoSize = True
        Me.Label24.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label24.Location = New System.Drawing.Point(16, 146)
        Me.Label24.Name = "Label24"
        Me.Label24.Size = New System.Drawing.Size(102, 13)
        Me.Label24.TabIndex = 83
        Me.Label24.Text = "Principal Operation :"
        '
        'txtPrincipalOperation
        '
        Me.txtPrincipalOperation.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtPrincipalOperation.Location = New System.Drawing.Point(19, 162)
        Me.txtPrincipalOperation.Name = "txtPrincipalOperation"
        Me.txtPrincipalOperation.Size = New System.Drawing.Size(423, 20)
        Me.txtPrincipalOperation.TabIndex = 86
        '
        'Label25
        '
        Me.Label25.AutoSize = True
        Me.Label25.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.Label25.Location = New System.Drawing.Point(16, 185)
        Me.Label25.Name = "Label25"
        Me.Label25.Size = New System.Drawing.Size(88, 13)
        Me.Label25.TabIndex = 82
        Me.Label25.Text = "Other Operation :"
        '
        'txtotherOperation
        '
        Me.txtotherOperation.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtotherOperation.Location = New System.Drawing.Point(19, 201)
        Me.txtotherOperation.Name = "txtotherOperation"
        Me.txtotherOperation.Size = New System.Drawing.Size(422, 20)
        Me.txtotherOperation.TabIndex = 84
        '
        'GroupBox1
        '
        Me.GroupBox1.Controls.Add(Me.rdoDischarge)
        Me.GroupBox1.Controls.Add(Me.rdoTransfered)
        Me.GroupBox1.Controls.Add(Me.rdoAbsconded)
        Me.GroupBox1.Controls.Add(Me.rdoHAMA)
        Me.GroupBox1.Font = New System.Drawing.Font("Arial", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.GroupBox1.Location = New System.Drawing.Point(9, 316)
        Me.GroupBox1.Name = "GroupBox1"
        Me.GroupBox1.Size = New System.Drawing.Size(216, 93)
        Me.GroupBox1.TabIndex = 71
        Me.GroupBox1.TabStop = False
        Me.GroupBox1.Text = "Disposition "
        '
        'rdoDischarge
        '
        Me.rdoDischarge.AutoSize = True
        Me.rdoDischarge.Location = New System.Drawing.Point(16, 27)
        Me.rdoDischarge.Name = "rdoDischarge"
        Me.rdoDischarge.Size = New System.Drawing.Size(82, 19)
        Me.rdoDischarge.TabIndex = 13
        Me.rdoDischarge.TabStop = True
        Me.rdoDischarge.Text = "Discharge"
        Me.rdoDischarge.UseVisualStyleBackColor = True
        '
        'rdoTransfered
        '
        Me.rdoTransfered.AutoSize = True
        Me.rdoTransfered.Location = New System.Drawing.Point(16, 52)
        Me.rdoTransfered.Name = "rdoTransfered"
        Me.rdoTransfered.Size = New System.Drawing.Size(89, 19)
        Me.rdoTransfered.TabIndex = 13
        Me.rdoTransfered.Text = "Transferred"
        Me.rdoTransfered.UseVisualStyleBackColor = True
        '
        'rdoAbsconded
        '
        Me.rdoAbsconded.AutoSize = True
        Me.rdoAbsconded.Location = New System.Drawing.Point(112, 52)
        Me.rdoAbsconded.Name = "rdoAbsconded"
        Me.rdoAbsconded.Size = New System.Drawing.Size(87, 19)
        Me.rdoAbsconded.TabIndex = 13
        Me.rdoAbsconded.TabStop = True
        Me.rdoAbsconded.Text = "Absconded"
        Me.rdoAbsconded.UseVisualStyleBackColor = True
        '
        'rdoHAMA
        '
        Me.rdoHAMA.AutoSize = True
        Me.rdoHAMA.Location = New System.Drawing.Point(112, 27)
        Me.rdoHAMA.Name = "rdoHAMA"
        Me.rdoHAMA.Size = New System.Drawing.Size(57, 19)
        Me.rdoHAMA.TabIndex = 13
        Me.rdoHAMA.TabStop = True
        Me.rdoHAMA.Text = "HAMA"
        Me.rdoHAMA.UseVisualStyleBackColor = True
        '
        'GroupBox2
        '
        Me.GroupBox2.Controls.Add(Me.rdoRecovered)
        Me.GroupBox2.Controls.Add(Me.rdoImprove)
        Me.GroupBox2.Controls.Add(Me.rdpNo)
        Me.GroupBox2.Controls.Add(Me.rdoN48h)
        Me.GroupBox2.Controls.Add(Me.rdoAutopsy)
        Me.GroupBox2.Controls.Add(Me.rdoP48H)
        Me.GroupBox2.Controls.Add(Me.rdoDied)
        Me.GroupBox2.Controls.Add(Me.rdoUnImprove)
        Me.GroupBox2.Font = New System.Drawing.Font("Arial", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.GroupBox2.Location = New System.Drawing.Point(231, 317)
        Me.GroupBox2.Name = "GroupBox2"
        Me.GroupBox2.Size = New System.Drawing.Size(315, 92)
        Me.GroupBox2.TabIndex = 72
        Me.GroupBox2.TabStop = False
        Me.GroupBox2.Text = "Result"
        '
        'rdoRecovered
        '
        Me.rdoRecovered.AutoSize = True
        Me.rdoRecovered.Location = New System.Drawing.Point(34, 18)
        Me.rdoRecovered.Name = "rdoRecovered"
        Me.rdoRecovered.Size = New System.Drawing.Size(84, 19)
        Me.rdoRecovered.TabIndex = 13
        Me.rdoRecovered.TabStop = True
        Me.rdoRecovered.Text = "Recovered"
        Me.rdoRecovered.UseVisualStyleBackColor = True
        '
        'rdoImprove
        '
        Me.rdoImprove.AutoSize = True
        Me.rdoImprove.Location = New System.Drawing.Point(34, 42)
        Me.rdoImprove.Name = "rdoImprove"
        Me.rdoImprove.Size = New System.Drawing.Size(76, 19)
        Me.rdoImprove.TabIndex = 13
        Me.rdoImprove.TabStop = True
        Me.rdoImprove.Text = "Improved"
        Me.rdoImprove.UseVisualStyleBackColor = True
        '
        'rdpNo
        '
        Me.rdpNo.AutoSize = True
        Me.rdpNo.Location = New System.Drawing.Point(235, 43)
        Me.rdpNo.Name = "rdpNo"
        Me.rdpNo.Size = New System.Drawing.Size(41, 19)
        Me.rdpNo.TabIndex = 13
        Me.rdpNo.TabStop = True
        Me.rdpNo.Text = "No"
        Me.rdpNo.UseVisualStyleBackColor = True
        '
        'rdoN48h
        '
        Me.rdoN48h.AutoSize = True
        Me.rdoN48h.Location = New System.Drawing.Point(139, 42)
        Me.rdoN48h.Name = "rdoN48h"
        Me.rdoN48h.Size = New System.Drawing.Size(77, 19)
        Me.rdoN48h.TabIndex = 13
        Me.rdoN48h.TabStop = True
        Me.rdoN48h.Text = "-48Hours"
        Me.rdoN48h.UseVisualStyleBackColor = True
        '
        'rdoAutopsy
        '
        Me.rdoAutopsy.AutoSize = True
        Me.rdoAutopsy.Location = New System.Drawing.Point(233, 18)
        Me.rdoAutopsy.Name = "rdoAutopsy"
        Me.rdoAutopsy.Size = New System.Drawing.Size(68, 19)
        Me.rdoAutopsy.TabIndex = 13
        Me.rdoAutopsy.TabStop = True
        Me.rdoAutopsy.Text = "Autopsy"
        Me.rdoAutopsy.UseVisualStyleBackColor = True
        '
        'rdoP48H
        '
        Me.rdoP48H.AutoSize = True
        Me.rdoP48H.Location = New System.Drawing.Point(139, 67)
        Me.rdoP48H.Name = "rdoP48H"
        Me.rdoP48H.Size = New System.Drawing.Size(78, 19)
        Me.rdoP48H.TabIndex = 13
        Me.rdoP48H.TabStop = True
        Me.rdoP48H.Text = "+48hours"
        Me.rdoP48H.UseVisualStyleBackColor = True
        '
        'rdoDied
        '
        Me.rdoDied.AutoSize = True
        Me.rdoDied.Location = New System.Drawing.Point(139, 18)
        Me.rdoDied.Name = "rdoDied"
        Me.rdoDied.Size = New System.Drawing.Size(51, 19)
        Me.rdoDied.TabIndex = 13
        Me.rdoDied.TabStop = True
        Me.rdoDied.Text = "Died"
        Me.rdoDied.UseVisualStyleBackColor = True
        '
        'rdoUnImprove
        '
        Me.rdoUnImprove.AutoSize = True
        Me.rdoUnImprove.Location = New System.Drawing.Point(34, 67)
        Me.rdoUnImprove.Name = "rdoUnImprove"
        Me.rdoUnImprove.Size = New System.Drawing.Size(92, 19)
        Me.rdoUnImprove.TabIndex = 13
        Me.rdoUnImprove.TabStop = True
        Me.rdoUnImprove.Text = "Unimproved"
        Me.rdoUnImprove.UseVisualStyleBackColor = True
        '
        'btnSave
        '
        Me.btnSave.Font = New System.Drawing.Font("Arial", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.btnSave.Location = New System.Drawing.Point(578, 362)
        Me.btnSave.Name = "btnSave"
        Me.btnSave.Size = New System.Drawing.Size(85, 35)
        Me.btnSave.TabIndex = 5
        Me.btnSave.Text = "Save"
        Me.btnSave.UseVisualStyleBackColor = True
        '
        'btnClose
        '
        Me.btnClose.DialogResult = System.Windows.Forms.DialogResult.Cancel
        Me.btnClose.Font = New System.Drawing.Font("Arial", 9.0!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.btnClose.Location = New System.Drawing.Point(669, 363)
        Me.btnClose.Name = "btnClose"
        Me.btnClose.Size = New System.Drawing.Size(83, 35)
        Me.btnClose.TabIndex = 5
        Me.btnClose.Text = "Close"
        Me.btnClose.UseVisualStyleBackColor = True
        '
        'txtICDRUVCODE
        '
        Me.txtICDRUVCODE.Font = New System.Drawing.Font("Microsoft Sans Serif", 8.25!, System.Drawing.FontStyle.Regular, System.Drawing.GraphicsUnit.Point, CType(0, Byte))
        Me.txtICDRUVCODE.Location = New System.Drawing.Point(421, 36)
        Me.txtICDRUVCODE.Name = "txtICDRUVCODE"
        Me.txtICDRUVCODE.Size = New System.Drawing.Size(316, 55)
        Me.txtICDRUVCODE.TabIndex = 89
        Me.txtICDRUVCODE.Text = ""
        '
        'Label19
        '
        Me.Label19.AutoSize = True
        Me.Label19.Location = New System.Drawing.Point(410, 20)
        Me.Label19.Name = "Label19"
        Me.Label19.Size = New System.Drawing.Size(86, 13)
        Me.Label19.TabIndex = 90
        Me.Label19.Text = "ICD/RUV CODE"
        '
        'GroupBox3
        '
        Me.GroupBox3.Controls.Add(Me.btnSave)
        Me.GroupBox3.Controls.Add(Me.GroupBox4)
        Me.GroupBox3.Controls.Add(Me.btnClose)
        Me.GroupBox3.Controls.Add(Me.GroupBox2)
        Me.GroupBox3.Controls.Add(Me.GroupBox1)
        Me.GroupBox3.Controls.Add(Me.txtPatient)
        Me.GroupBox3.Controls.Add(Me.Label3)
        Me.GroupBox3.Controls.Add(Me.txtAddress)
        Me.GroupBox3.Controls.Add(Me.Label5)
        Me.GroupBox3.Controls.Add(Me.Label8)
        Me.GroupBox3.Controls.Add(Me.txtReferredBy)
        Me.GroupBox3.Controls.Add(Me.txtCheifComplaint)
        Me.GroupBox3.Controls.Add(Me.Label17)
        Me.GroupBox3.Controls.Add(Me.txtrelationtoPatient)
        Me.GroupBox3.Controls.Add(Me.Label23)
        Me.GroupBox3.Controls.Add(Me.txtaddressofinformant)
        Me.GroupBox3.Controls.Add(Me.Label20)
        Me.GroupBox3.Controls.Add(Me.Label22)
        Me.GroupBox3.Controls.Add(Me.txtallergicto)
        Me.GroupBox3.Controls.Add(Me.txtdatafurnishby)
        Me.GroupBox3.Controls.Add(Me.Label21)
        Me.GroupBox3.Controls.Add(Me.txtAdmittingClerk)
        Me.GroupBox3.Controls.Add(Me.Label15)
        Me.GroupBox3.Controls.Add(Me.txtNumays)
        Me.GroupBox3.Controls.Add(Me.Label14)
        Me.GroupBox3.Controls.Add(Me.dtpDischargeDate)
        Me.GroupBox3.Controls.Add(Me.Label9)
        Me.GroupBox3.Controls.Add(Me.Label12)
        Me.GroupBox3.Controls.Add(Me.txtAdmittingDate)
        Me.GroupBox3.Controls.Add(Me.txtRoom)
        Me.GroupBox3.Controls.Add(Me.txtBed)
        Me.GroupBox3.Controls.Add(Me.Label11)
        Me.GroupBox3.Controls.Add(Me.Label4)
        Me.GroupBox3.Controls.Add(Me.Label13)
        Me.GroupBox3.Controls.Add(Me.txtPhysician)
        Me.GroupBox3.Controls.Add(Me.Label16)
        Me.GroupBox3.Controls.Add(Me.txtStation)
        Me.GroupBox3.Location = New System.Drawing.Point(12, 90)
        Me.GroupBox3.Name = "GroupBox3"
        Me.GroupBox3.Size = New System.Drawing.Size(770, 420)
        Me.GroupBox3.TabIndex = 91
        Me.GroupBox3.TabStop = False
        Me.GroupBox3.Text = "Discharge Details"
        '
        'GroupBox4
        '
        Me.GroupBox4.Controls.Add(Me.txtFinalDiagnosis)
        Me.GroupBox4.Controls.Add(Me.txtadmittingDiagnosis)
        Me.GroupBox4.Controls.Add(Me.txtICDRUVCODE)
        Me.GroupBox4.Controls.Add(Me.Label19)
        Me.GroupBox4.Controls.Add(Me.Label6)
        Me.GroupBox4.Controls.Add(Me.Label7)
        Me.GroupBox4.Controls.Add(Me.txtOtherDiagnosis)
        Me.GroupBox4.Controls.Add(Me.Label18)
        Me.GroupBox4.Controls.Add(Me.Label24)
        Me.GroupBox4.Controls.Add(Me.txtPrincipalOperation)
        Me.GroupBox4.Controls.Add(Me.txtotherOperation)
        Me.GroupBox4.Controls.Add(Me.Label25)
        Me.GroupBox4.Location = New System.Drawing.Point(9, 209)
        Me.GroupBox4.Name = "GroupBox4"
        Me.GroupBox4.Size = New System.Drawing.Size(755, 100)
        Me.GroupBox4.TabIndex = 92
        Me.GroupBox4.TabStop = False
        Me.GroupBox4.Text = "Diagnosis"
        '
        'txtFinalDiagnosis
        '
        Me.txtFinalDiagnosis.FormattingEnabled = True
        Me.txtFinalDiagnosis.Location = New System.Drawing.Point(134, 44)
        Me.txtFinalDiagnosis.Name = "txtFinalDiagnosis"
        Me.txtFinalDiagnosis.Size = New System.Drawing.Size(270, 21)
        Me.txtFinalDiagnosis.TabIndex = 91
        '
        'frmDischargeSum
        '
        Me.AutoScaleDimensions = New System.Drawing.SizeF(6.0!, 13.0!)
        Me.AutoScaleMode = System.Windows.Forms.AutoScaleMode.Font
        Me.ClientSize = New System.Drawing.Size(791, 542)
        Me.Controls.Add(Me.GroupBox3)
        Me.Controls.Add(Me.LBLADMITTINGID)
        Me.Controls.Add(Me.Label10)
        Me.Controls.Add(Me.Label2)
        Me.Controls.Add(Me.Label1)
        Me.Controls.Add(Me.txtCaseNum)
        Me.Controls.Add(Me.txtHostpitalNum)
        Me.Name = "frmDischargeSum"
        Me.ShowIcon = False
        Me.StartPosition = System.Windows.Forms.FormStartPosition.CenterScreen
        Me.GroupBox1.ResumeLayout(False)
        Me.GroupBox1.PerformLayout()
        Me.GroupBox2.ResumeLayout(False)
        Me.GroupBox2.PerformLayout()
        Me.GroupBox3.ResumeLayout(False)
        Me.GroupBox3.PerformLayout()
        Me.GroupBox4.ResumeLayout(False)
        Me.GroupBox4.PerformLayout()
        Me.ResumeLayout(False)
        Me.PerformLayout()

    End Sub
    Friend WithEvents txtHostpitalNum As System.Windows.Forms.TextBox
    Friend WithEvents Label1 As System.Windows.Forms.Label
    Friend WithEvents txtCaseNum As System.Windows.Forms.TextBox
    Friend WithEvents Label2 As System.Windows.Forms.Label
    Friend WithEvents Label10 As System.Windows.Forms.Label
    Friend WithEvents LBLADMITTINGID As System.Windows.Forms.Label
    Friend WithEvents Label3 As System.Windows.Forms.Label
    Friend WithEvents txtPatient As System.Windows.Forms.TextBox
    Friend WithEvents Label16 As System.Windows.Forms.Label
    Friend WithEvents txtAddress As System.Windows.Forms.TextBox
    Friend WithEvents Label13 As System.Windows.Forms.Label
    Friend WithEvents txtStation As System.Windows.Forms.TextBox
    Friend WithEvents Label11 As System.Windows.Forms.Label
    Friend WithEvents txtRoom As System.Windows.Forms.TextBox
    Friend WithEvents Label12 As System.Windows.Forms.Label
    Friend WithEvents txtBed As System.Windows.Forms.TextBox
    Friend WithEvents Label5 As System.Windows.Forms.Label
    Friend WithEvents txtAdmittingDate As System.Windows.Forms.TextBox
    Friend WithEvents Label9 As System.Windows.Forms.Label
    Friend WithEvents dtpDischargeDate As System.Windows.Forms.DateTimePicker
    Friend WithEvents Label14 As System.Windows.Forms.Label
    Friend WithEvents txtNumays As System.Windows.Forms.TextBox
    Friend WithEvents Label15 As System.Windows.Forms.Label
    Friend WithEvents txtAdmittingClerk As System.Windows.Forms.TextBox
    Friend WithEvents Label4 As System.Windows.Forms.Label
    Friend WithEvents txtPhysician As System.Windows.Forms.ComboBox
    Friend WithEvents Label21 As System.Windows.Forms.Label
    Friend WithEvents txtallergicto As System.Windows.Forms.TextBox
    Friend WithEvents Label22 As System.Windows.Forms.Label
    Friend WithEvents txtdatafurnishby As System.Windows.Forms.TextBox
    Friend WithEvents Label20 As System.Windows.Forms.Label
    Friend WithEvents txtaddressofinformant As System.Windows.Forms.TextBox
    Friend WithEvents Label23 As System.Windows.Forms.Label
    Friend WithEvents txtrelationtoPatient As System.Windows.Forms.TextBox
    Friend WithEvents Label17 As System.Windows.Forms.Label
    Friend WithEvents txtReferredBy As System.Windows.Forms.TextBox
    Friend WithEvents Label8 As System.Windows.Forms.Label
    Friend WithEvents txtCheifComplaint As System.Windows.Forms.TextBox
    Friend WithEvents Label6 As System.Windows.Forms.Label
    Friend WithEvents txtadmittingDiagnosis As System.Windows.Forms.TextBox
    Friend WithEvents Label18 As System.Windows.Forms.Label
    Friend WithEvents txtOtherDiagnosis As System.Windows.Forms.TextBox
    Friend WithEvents Label7 As System.Windows.Forms.Label
    Friend WithEvents Label24 As System.Windows.Forms.Label
    Friend WithEvents txtPrincipalOperation As System.Windows.Forms.TextBox
    Friend WithEvents Label25 As System.Windows.Forms.Label
    Friend WithEvents txtotherOperation As System.Windows.Forms.TextBox
    Friend WithEvents GroupBox1 As System.Windows.Forms.GroupBox
    Friend WithEvents rdoDischarge As System.Windows.Forms.RadioButton
    Friend WithEvents rdoTransfered As System.Windows.Forms.RadioButton
    Friend WithEvents rdoAbsconded As System.Windows.Forms.RadioButton
    Friend WithEvents rdoHAMA As System.Windows.Forms.RadioButton
    Friend WithEvents GroupBox2 As System.Windows.Forms.GroupBox
    Friend WithEvents rdoRecovered As System.Windows.Forms.RadioButton
    Friend WithEvents rdoImprove As System.Windows.Forms.RadioButton
    Friend WithEvents rdpNo As System.Windows.Forms.RadioButton
    Friend WithEvents rdoN48h As System.Windows.Forms.RadioButton
    Friend WithEvents rdoAutopsy As System.Windows.Forms.RadioButton
    Friend WithEvents rdoP48H As System.Windows.Forms.RadioButton
    Friend WithEvents rdoDied As System.Windows.Forms.RadioButton
    Friend WithEvents rdoUnImprove As System.Windows.Forms.RadioButton
    Friend WithEvents btnSave As System.Windows.Forms.Button
    Friend WithEvents btnClose As System.Windows.Forms.Button
    Friend WithEvents txtICDRUVCODE As System.Windows.Forms.RichTextBox
    Friend WithEvents Label19 As System.Windows.Forms.Label
    Friend WithEvents GroupBox3 As System.Windows.Forms.GroupBox
    Friend WithEvents GroupBox4 As System.Windows.Forms.GroupBox
    Friend WithEvents txtFinalDiagnosis As System.Windows.Forms.ComboBox
End Class
